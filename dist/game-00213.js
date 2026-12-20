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
"use strict";(()=>{var o1=Object.defineProperty;var a1=(n,t,e)=>t in n?o1(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var K=(n,t,e)=>a1(n,typeof t!="symbol"?t+"":t,e);var ho={x:-14.25,z:-12.52},Di=-18.24,gi=-10.55,Ui=-15.85,Ni=-12.65,uo=[{x1:Ui,x2:Ni,start:-13.9,end:-17.05,low:0,high:2.03,n:11},...[[Di,Ui],[Ni,gi]].map(([n,t])=>({x1:n,x2:t,start:-17.05,end:-13.9,low:2.03,high:4.06,n:11})),{x1:Di,x2:-16.05,start:-11.75,end:-6.95,low:4.06,high:7.5,n:19}],da=uo.flatMap(n=>Array.from({length:n.n},(t,e)=>({x:(n.x1+n.x2)/2,z:n.start+(e+.5)*(n.end-n.start)/n.n,w:n.x2-n.x1,d:Math.abs(n.end-n.start)/n.n,h:n.low+(e+1)*(n.high-n.low)/n.n,bottom:n.low})));function kn(n,t,e,i,r,s){return{x:(n+t)/2,z:(e+i)/2,w:t-n,d:i-e,bottom:r,h:s}}var Fr=[kn(Di,gi,-18.94,-17.05,0,2.03),kn(Di,gi,-13.9,-5.18,4.06-.26,4.06),kn(-16.05,gi,-11.75,-5.18,7.5-.24,7.5),kn(Di,-16.05,-6.95,-5.18,7.5-.24,7.5)],Bc=[...da,...Fr,...[[-18.55,Di],[gi,-10]].flatMap(([n,t])=>[kn(n,t,-19,-13.9,0,11),kn(n,t,-13.9,-5,3.29,11)]),kn(Di,Ui,-13.9-.13,-13.9,0,2.03),kn(Ni,gi,-13.9-.13,-13.9,0,2.03),kn(Di,gi,-19.1,-18.91,0,11),kn(Di,gi,-5.18,-5,0,11),kn(-16.05,gi,-12,-11.75,7.5,11),kn(-12.4,gi,-10.85,-5.18,4.06,4.06+1.22),kn(Ui,Ni,-13.9-.08,-13.9,4.06,4.06+1),...da.filter(n=>n.bottom===2.03).map(n=>kn(n.x<-14.25?Ui-.06:Ni-.06,n.x<-14.25?Ui+.06:Ni+.06,n.z-n.d/2,n.z+n.d/2,0,n.h)),kn(-16.12,-16,-11.75,-6.95,4.06,7.5)];function sn(n){return n.y===void 0||n.x<Di||n.x>gi||n.z<-18.94||n.z>-5.18||n.y<0?0:n.z<-17.05?2:n.z<-13.9?n.x<Ui?3:n.x>Ni?4:1:n.y<2.6?0:n.x<-16.05&&n.z>=-11.75?n.z<-6.95?6:7:n.y>=6.65?7:5}function I0(n){let t=sn(n);return t===7?"Rialto \xB7 Auditorium doors":t===6?"Rialto \xB7 Balcony stairs":t===5?"Rialto \xB7 Concessions":t?"Rialto \xB7 Grand staircase":void 0}var L0=n=>sn(n)===7&&n.z<-10.1&&Math.abs(n.x+13.32)<2.15,Bf={x:-14.25,z:-12,w:8.5,d:14,h:7.5,kind:"rialto"};function Hf(n,t){if(n===7)return 7.5;if(n===5)return 4.06;if(n===2)return 2.03;if(!n)return 0;let e=uo[n===1?0:n===6?3:1];return e.low+(t-e.start)*(e.high-e.low)/(e.end-e.start)}function Gf(n){let t=sn(n);if(t)return{...Bf,host:Bf,h:Hf(t,n.z),label:I0(n)}}function Vf(n,t,e,i){if(n<Di+e||n>gi-e||t<-18.91+e||t>-5.18-e)return!1;let r=n>Ui&&n<Ni;return t>-17.05-e&&t<-13.9+e&&(Math.abs(n-Ui)<e+.075||Math.abs(n-Ni)<e+.075)?!1:i===1||!i?t<=-17.05||r:t<-13.9?i!==5||!r:i===2||i===3||i===4?!r:t<-13.9+e+.07&&r?!1:i===7?n<-16.05-e-.06||n>-16.05+e+.06&&t>=-11.75+e+.1||t>=-6.95+e+.06:i===6?n<-16.05-e-.06||t<-11.75-e:t>=-11.75-e&&n<-16.05+e+.06&&n>=-16.05-e-.06?!1:t>=-11.75&&n<-16.05?i===5&&t<-6.95:!(n>-12.4-e&&t>-10.85-e)}function Wf(n,t,e,i){let r=sn(n);if(!r&&(n.y<0||n.z<-13.9||n.z>=-13.9+i+.11||n.x<=Ui+i+.075||n.x>=Ni-i-.075||n.z>=-13.9+i&&(n.z+e>=-13.9+i||n.x+t<=Ui+i+.075||n.x+t>=Ni-i-.075)))return!1;if(Vf(n.x+t,n.z,i,r)&&(n.x+=t),Vf(n.x,n.z+e,i,r)&&(n.z+=e),r===1&&n.z>=-13.9||r===6&&n.z<-11.75){let o=r===1?1.46:5.68;n.y>o&&(n.y=o,n.vy=Math.min(0,n.vy))}let s=Hf(sn(n),n.z);return(n.grounded||n.y<s)&&(n.y=s,n.vy=0,n.grounded=!0),!0}var Li=(n,t)=>({x:n,z:t}),R0=Li(-14.25,-18),fa=Li(-17.1,-5.99),P0=Li(-15.22,-6.02),Ss=Li(-17.1,-12.79),kc=Li(-14.1,-12.79);function Xf(n,t){let e=sn(n),i=sn(t);if(!e)return R0;if(e===i&&e!==5&&e!==7)return t;let r=i>e,o=e===3||i===3||!(e===4||i===4)&&(i>=6||(i===5?t.x:n.x)<-14.25)?-17.1:-11.65,a=c=>Math.abs(n.x-c.x)<.28;if(e===1)return r?R0:ho;if(e===2){let c=Li(r?o:R0.x,-18);return a(c)?r?Li(o,-12.84):ho:c}if(e===3||e===4)return i>=5?Li(e===3?-17.1:-11.65,-12.84):Li(e===3?-17.1:-11.65,-18);if(e===5){if(r&&a(Ss))return fa;if(n.z>-11.97&&(i!==5||t.x<-16.1!=n.x<-16.1||t.x>-12.69&&n.z>-11.15))return n.x<-16.1?Ss:kc;if(i===5)return t.z>-11.75&&t.x<-16.1&&!a(Ss)?Ss:t.z>-11.75&&n.x<-16.1&&!a(kc)||t.z>-10.92&&n.x>-12.72?kc:t;let c=r?Ss:Li(o,-12.79);return a(c)&&n.z<-12.15?r?fa:Li(o,-18):c}return e===6?r?fa:Ss:i===7?n.x<-15.78&&t.z<-6.6||t.x<-15.78&&n.z<-6.6?P0:t:n.z<-6.5&&n.x>-16.4?P0:a(fa)?Ss:fa}var Jt={top:-16.125,end:-6.5,half:1.375,edge:27.5,inside:33,outside:35.75,landing:-2.02},ke={west:10,east:26.9,north:-23.5,south:10.5},bt={lip:-22.5,wall:-18.5,bottom:-16.25,z:-16,half:1.2,count:25},Yn={west:-20,east:-9.75,north:-19.5,south:-4.5},Be={x:-5.6,z:2.25,r:.615},U0=n=>Xt(n)&&n.z>Yn.south&&n.z<9&&n.x<-4.79,xr=[{x:-18,z:Yn.south,dir:-1,label:"Block utilities"},{x:-20.12,z:9,dir:1,label:"Rialto storage"}],vi=(n,t=0)=>Math.abs(n-bt.z)<=bt.half-t+1e-6,Mi=n=>n.x>bt.lip&&n.x<bt.bottom&&vi(n.z)&&(n.y??0)<0,Xt=n=>n.x>=Jt.edge||(n.y??0)<-1.7||Mi(n),N0=n=>Xt(n)&&n.x<=Yn.east&&n.z<=Yn.south,Vc=n=>-4.6*Math.min(1,Math.max(0,(n-bt.lip)/(bt.bottom-bt.lip))),Zf={x:-20.34,z:bt.z,w:3.68,d:2.56,h:1.28,kind:"hatch"},Kf={x:-20.5,z:bt.z,w:4,d:2.4,bottom:0,h:.16,kind:"wall"},Hc=Array.from({length:bt.count},(n,t)=>{let e=(bt.bottom-bt.lip)/bt.count,i=bt.lip+(t+.5)*e;return{x:i,z:bt.z,w:e,d:2*bt.half,h:Vc(i),bottom:-4.6-.21}}),ma=[{kind:"kernels",x:-19.38,z:-12.59,w:1.18,d:3.4,h:2.93},{kind:"syrup",x:-19.38,z:-8.69,w:1.18,d:3.62,h:2.93},{kind:"candy",x:-16.1,z:-18.88,w:5.9,d:1.17,h:2.93},{kind:"reels",x:-10.39,z:-16.51,w:1.16,d:4.41,h:2.87},{kind:"cameras",x:-10.43,z:-12.31,w:1.24,d:3.04,h:1.95},{kind:"workbench",x:-12.46,z:-5.18,w:3.97,d:1.29,h:1.87},{kind:"toolbox",x:-15.16,z:-5.15,w:1.08,d:.88,h:1.28},{kind:"projector",x:-14.85,z:-10.87,w:2.97,d:1.12,h:2.05},{kind:"cartons",x:-11.03,z:-8.92,w:1.62,d:1.26,h:1.19}],kr=(n,t=0)=>Math.abs(n-Jt.top)<=Jt.half-t+1e-6,Jf=({x:n,z:t})=>{if(t<=Jt.top+Jt.half)return Jt.landing*Math.max(0,Math.min(1,(n-Jt.edge)/(Jt.inside-Jt.edge)));let e=(t-Jt.top-Jt.half)/(Jt.end-Jt.top-2*Jt.half);return Jt.landing+(-4.6-Jt.landing)*Math.min(1,e)},Zn=n=>Xt(n)?Mi(n)?Vc(n.x):n.x<Jt.edge?-4.6:Jf(n):0,$f=n=>n.x<jt.front?"Freight lift":N0(n)?Mi(n)?"Rialto \xB7 Cellar stairs":"Rialto \xB7 Storage cellar":Xt(n)?U0(n)?n.x>-14?"Mercer \xB7 Sewer":n.z>4.9||n.z<-1?"B1 \xB7 Maintenance hall":"B1 \xB7 Pump room":n.x<-10?"B1 \xB7 Block utilities":n.x<10?"Service tunnel":n.x>=Jt.edge?"P2 \xB7 Access ramp":"P2 \xB7 Lower garage":void 0,Gc=n=>Xt(n)&&n.x>=10&&n.x<12.18&&Math.abs(n.z-Jt.end)<1.32,po=[0,1].flatMap(n=>Array.from({length:10},(t,e)=>({x:n?24.06:12.84,z:(e<5?-22:-4.5)+(e%5+.5)*2.7,side:n,n:e+1+n*10}))),ga=[2,8,14,17].map((n,t)=>({...po[n-1],kind:"car",w:4.7,d:2.15,h:1.51,paint:[10303273,8492175,13942151,2643572][t]})),xa=[15.79,21.11].flatMap(n=>[-19.3,-11.2,-1.8,6.3].map(t=>({x:n,z:t,w:.71,d:.71,h:4.38,kind:"column"}))),ba=[[16.1,-15.6,1.58,1.38,1.26],[17.57,-15.39,1.29,1.05,.83],[22.38,-21.89,1.41,1.5,1.62],[12.47,-9.87,1.52,1.44,1.03],[20.53,-3.2,1.42,1.53,1.43],[19.22,3.68,1.45,1.26,1.62],[20.61,3.54,1.21,1.18,.94],[13.67,8.53,1.52,1.35,1.38]].map(([n,t,e,i,r])=>({x:n,z:t,w:e,d:i,h:r,kind:"crate"})),jt={front:-27.5,back:-31.3,z:16,half:1.6},qf={west:jt.front,east:-10,north:9,south:23},ya=n=>Xt(n)&&n.x<=qf.east&&n.z>=qf.north,Es=(n,t=0)=>Math.abs(n-jt.z)<=jt.half-t+1e-6,_a=[[-24.3,9.69,5.2,1.35,3.27,"rack"],[-15.15,9.69,6.8,1.35,3.27,"rack"],[-23.6,22.35,5.6,1.28,3.13,"switchboard"],[-16.7,22.35,6.4,1.28,3.13,"switchboard"],[-21.75,13.25,.78,.78,4.2,"column"],[-15.75,19.25,.78,.78,4.2,"column"],[-21.15,12.15,1.62,1.35,1.36,"crate"],[-19.66,12.15,1.3,1.3,.86,"crate"],[-23.5,19.67,1.64,1.58,1.27,"crate"],[-15.15,18.07,1.62,1.42,1.48,"crate"],[-12.55,12.68,1.45,1.44,.99,"crate"]].map(([n,t,e,i,r,s])=>({x:+n,z:+t,w:+e,d:+i,h:+r,kind:String(s)})),z0=[{x:-22.95,z:1.92,w:2.06,d:5.56,h:3.45,kind:"boilers"},{x:-20.78,z:-.22,w:2.05,d:1.51,h:3.35,kind:"furnace"},{x:-16.16,z:4.19,w:3.36,d:1.37,h:2.4,kind:"pumps"},{x:-15.17,z:-.48,w:2.12,d:.91,h:2.65,kind:"controls"}],va=[...xa,...ba,...ga,..._a,...ma,...z0];function pt(n,t,e,i,r=-4.6,s=-.25){return{x:(n+t)/2,z:(e+i)/2,w:t-n,d:i-e,h:s,bottom:r,kind:"wall"}}var{edge:Ts,top:Xn,end:xi,half:xe,inside:qn,outside:mr}=Jt,zi=mr-qn,mo=[{z:Xn+xe,sign:-1,y:Jt.landing},{z:xi-xe,sign:1,y:-4.6}];function F0(n,t=0,e=!1){if(n.x<=qn)return!0;for(let i of mo){let r=n.z-i.z;if(r*i.sign<=0)continue;let s=Math.hypot(n.x-qn,r),o=zi-t;if(s>o)return e&&(n.x=qn+(n.x-qn)*o/s,n.z=i.z+r*o/s),!1}return!0}var Ma=[pt(9.8,10,-23.7,-8),pt(9.8,10,-5,10.7),pt(10,27.1,-23.7,-23.5),pt(10,27.1,10.5,10.7),pt(26.9,27.1,-23.5,xi-xe),pt(26.9,27.1,xi+xe,10.5)],O0=[pt(Ts,mr+.2,Xn-xe-.2,Xn-xe,-4.6,3.54),pt(Ts,qn,Xn+xe,Xn+xe+.2,-4.6,3.54),pt(qn-.2,qn,Xn+xe,xi-xe,-4.6,1.36),pt(mr,mr+.2,Xn-xe,xi+xe,-4.6,1.36),pt(26.9,qn,xi-xe-.2,xi-xe,-4.6,-.25),pt(26.9,mr+.2,xi+xe,xi+xe+.2,-4.6,-.25)],go=[pt(-27.5,-10,9,23),pt(-10,-1.5,14.5,17.5),pt(-4.5,-1.5,-5,14.5),pt(-4.5,10,-8,-5)],Sa=[pt(-27.7,-27.5,8.8,14.4),pt(-27.7,-27.5,17.6,23.2),pt(-27.5,-21.12,8.8,9),pt(-19.12,-10,8.8,9),pt(-27.5,-10,23,23.2),pt(-10,-9.8,8.8,14.5),pt(-10,-9.8,17.5,23.2),pt(-10,-4.5,14.3,14.5),pt(-10,-1.3,17.5,17.7),pt(-4.7,-4.5,-8.2,14.5),pt(-1.5,-1.3,-5,17.5),pt(-4.5,10,-8.2,-8),pt(-1.5,10,-5,-4.8)],br=[pt(-10.36,-9.8,14.5,17.5),pt(9.8,10.36,-8,-5)],{west:Zi,east:gr,north:ws,south:bi}=Yn,{lip:pa,wall:c1,bottom:D0,z:yi,half:_i}=bt,wa=[pt(Zi-.18,gr+.18,ws-.18,ws),pt(Zi-.18,-19,bi,bi+.18),pt(-17,gr+.18,bi,bi+.18),pt(gr,gr+.18,ws,bi),pt(Zi-.18,Zi,ws,yi-_i),pt(Zi-.18,Zi,yi+_i,bi),pt(pa,D0,yi-_i-.14,yi-_i,-4.6,0),pt(pa,D0,yi+_i,yi+_i+.14,-4.6,0)],k0=[pt(Zi,gr,ws,yi-_i,-.37,-.16),pt(Zi,gr,yi+_i,bi,-.37,-.16),pt(c1,gr,yi-_i,yi+_i,-.37,-.16),pt(Zi,gr,ws,bi,-4.6-.21,-4.6)],Br=xr.map(n=>pt(n.x-1,n.x+1,n.z-.13,n.z+.13,-4.6,-4.6+2.7)),As=[pt(-21.72,-18.52,4.9,9),pt(-24,-14,-1,4.9),pt(-19.6,-16.4,bi,-1),pt(-14,-4.85,.6,3.9)],{x:fo,z:Yf,r:Or}=Be,B0=[...As.slice(0,3),pt(-14,fo-Or,.6,3.9),pt(fo+Or,-4.85,.6,3.9),pt(fo-Or,fo+Or,.6,Yf-Or),pt(fo-Or,fo+Or,Yf+Or,3.9)].map(n=>({...n,h:-.16,bottom:-.56})),Ta=[pt(-21.92,-21.72,4.9,8.8),pt(-18.52,-18.32,4.9,8.8),pt(-24.2,-21.72,4.9,5.1),pt(-18.52,-13.8,4.9,5.1),pt(-24.2,-24,-1,4.9),pt(-24.2,-19.6,-1.2,-1),pt(-16.4,-13.8,-1.2,-1),pt(-19.8,-19.6,bi+.18,-1),pt(-16.4,-16.2,bi+.18,-1),pt(-14,-13.8,-1,.6),pt(-14,-13.8,3.9,4.9),pt(-14,-4.85,.4,.6),pt(-14,-4.85,3.9,4.1),pt(-4.85,-4.72,.4,4.1)],Ea=[...Ma,...O0,...Sa,...wa,...Ta],jf=[0,-4.6].map(n=>pt(-27.6,-27.45,14.4,17.6,n,n+3)),l1=pt(-31.5,-31.3,14.2,17.8,-4.6,3.1);function V0(n,t=0){if(n.z<=bi&&n.x<=gr)return n.x>pa&&n.x<D0&&vi(n.z,t)||n.x>=Zi&&n.z>=ws;if(n.x<ke.west)return n.x>=jt.back&&n.x<jt.front&&Es(n.z)||As.some(r=>Math.abs(n.x-r.x)<=r.w/2+1e-6&&Math.abs(n.z-r.z)<=r.d/2+1e-6)||go.some(r=>Math.abs(n.x-r.x)<=r.w/2&&Math.abs(n.z-r.z)<=r.d/2);if(!F0(n,t))return!1;let{x:e,z:i}=n;return e>=ke.west&&e<=ke.east&&i>=ke.north&&i<=ke.south||e>=Ts&&e<=mr&&kr(i)||e>=qn&&e<=mr&&i>=Xn-xe&&i<=xi+xe||e>=ke.east&&e<=mr&&Math.abs(i-xi)<=xe}var Qf=[];function H0(n,t,e,i,r,s){for(let o=0;o<r;o++){let a={x:n+e*(s?(o+.5)/r:.5),z:t+i*(s?.5:(o+.5)/r)},c=Jf(a);Qf.push({...a,w:s?e/r:e,d:s?i:i/r,h:c,bottom:c-.35})}}H0(Ts,Xn-xe,qn-Ts,2*xe,66,!0);H0(qn,Xn-xe,2*xe,2*xe,1,!0);H0(qn,Xn+xe,2*xe,xi-Xn-2*xe,83,!1);var h1=mo.flatMap(({z:n,sign:t,y:e})=>Array.from({length:32},(i,r)=>{let s=(r+.5)*Math.PI/64,o=qn+zi*Math.cos(s),a=n+t*zi*Math.sin(s);return pt(o-.073,o+.073,a-.073,a+.073,e,e+3.4)})),td=[...h1,...B0,...As.map(n=>({...n,bottom:-4.6-.22,h:-4.6})),...Br.map(n=>({...n,bottom:n.h,h:-.16})),...k0,...Hc,pt(pa-.15,pa,yi-_i,yi+_i,-4.6,0),l1,pt(-31.5,-27.5,14.2,14.4,-4.6,3.1),pt(-31.5,-27.5,17.6,17.8,-4.6,3.1),pt(-27.6,-27.4,14.4,17.6,-4.6+2.82,0),...go.flatMap(n=>[{...n,bottom:-.52,h:-.27},{...n,bottom:-4.6-.2,h:-4.6}]),...Ea,...Qf,pt(10,27.48,-23.5,10.5,-.25,0),pt(10,mr,-23.5,10.5,-4.6-.25,-4.6),...[[-23.5,Xn-xe],[Xn+xe,10.5]].map(([n,t])=>pt(Ts,Ts+.15,n,t,0,3.6))];var Se={west:-27.5,east:27.5,north:-31,south:22},X={start:10.62,end:16.34,north:13.52,south:17.28,steps:22,back:18.18,front:10.45,rail:13.24,stockNorth:5.46,storeNorth:4.56,storeSouth:8.84},on=(X.north+X.south)/2,Ke=({x:n,z:t})=>n>=X.start&&n<X.end&&t>X.north&&t<X.south,xo=[{kind:"rxShelves",x:13.68,z:4.86,w:6.44,d:.6,h:2.38},{kind:"rxIsland",x:13.39,z:6.98,w:2.28,d:.7,h:1.22},{kind:"rxCounter",x:16.1,z:6.38,w:.88,d:2.44,h:1.03},{kind:"rxDrawers",x:17.94,z:6.78,w:.48,d:3.92,h:2.48}],ed={x:xo[2].x,z:xo[2].z+.55,y:xo[2].h+.03},Ft={x:-14.25,parts:13.7,bay:18.3,back:26,width:5.96,post:1.77,carZ:22.06,rise:2.03},Aa=n=>n<-10&&n>-18.5?Ft.back:Se.south,G0=[-1,1].map(n=>({kind:"hoist",x:Ft.x+n*Ft.post,z:Ft.carZ,w:.57,d:.7,h:4.16})),W0=[{kind:"toolwall",x:Ft.x,z:9.52,w:7.72,d:.94,h:1.07},{kind:"oilRack",x:-17.79,z:22.88,w:.69,d:3.82,h:2.25},{kind:"wheels",x:-10.79,z:24.99,w:.8,d:.8,h:1.43},{kind:"compressor",x:-10.89,z:20.49,w:.89,d:1.01,h:1.75},...G0],Ca=[{x:Ft.x,z:Ft.carZ,w:2.04,d:4.62,bottom:Ft.rise+.21,h:Ft.rise+.96},{x:Ft.x,z:Ft.carZ+.17,w:1.84,d:2.51,bottom:Ft.rise+.96,h:Ft.rise+1.52},...[-1,1].flatMap(n=>[{x:Ft.x+n*1.2,z:Ft.carZ,w:1.23,d:1.95,bottom:Ft.rise-.012,h:Ft.rise+.23},...[-1.388,1.471].map(t=>({x:Ft.x+n*.98,z:Ft.carZ+t,w:.27,d:.75,bottom:Ft.rise,h:Ft.rise+.77}))])],Vr=[{id:"rialto",side:-1,z:-12,size:3.8,label:"Rialto"},{id:"diner",side:-1,z:2,size:3.6,label:"Night Owl"},{id:"auto",side:-1,z:16,size:4.6,label:"Auto shop"},{id:"garage",side:1,z:-17,size:8.6,label:"Parking"},{id:"hotel",side:1,z:-3,size:3.6,label:"Laurel Hotel"},{id:"pharm",side:1,z:11,size:3.8,label:"Pharmacy"}],Ln=[{name:"Mercer Street",short:"Mercer",x:-.55,z:12,yaw:0,color:"#e8cab1"},{name:"Night Owl Diner",short:"Diner",x:-14.75,z:3.65,yaw:.02,color:"#7fe2d5",arrival:{x:-14.3,z:6.02,yaw:Math.PI,pitch:-.255}},{name:"Rialto Theatre",arrival:{x:1.25,z:-12,yaw:-Math.PI/2,pitch:.28},short:"Rialto",x:-11.5,z:-12,yaw:-Math.PI/2,color:"#ffac7e"},{name:"Service Alley",short:"Alley",x:-21.2,z:12.9,yaw:-.18,color:"#83c2cb"},{name:"East End Auto",short:"Auto",x:-11.45,z:16,yaw:-Math.PI/2,color:"#c2bd98",arrival:{x:-18.97,z:16,yaw:Math.PI/2,pitch:.015}},{name:"Laurel Hotel",short:"Hotel",x:12.75,z:-3.7,yaw:2.86,color:"#ffb262"},{name:"Parking Garage",short:"Garage",x:11.6,z:-17,yaw:1.49,color:"#9ccaff",arrival:{x:23.72,z:-16.125,yaw:Math.PI/2,pitch:.036}},{name:"Utility Yard",short:"Yard",x:20.65,z:12.8,yaw:.21,color:"#e9c86f"},{name:"Pharmacy Walk",short:"Walk",x:11.6,z:11,yaw:Math.PI/2,color:"#a9e4ae",arrival:{x:.35,z:11,yaw:Math.PI/2,pitch:.013}}];function Ki({x:n,z:t}){return Math.abs(n)<10?0:n<0?n<-18.5?3:t<-5?2:t>9?4:1:t<-10?6:n>18.5?7:t<4?5:8}var Cs=[];function Ve(n,t,e,i,r="brick",s=4.18){Cs.push({x:(n+t)/2,z:(e+i)/2,w:t-n,d:i-e,finish:r,h:s})}Ve(-27.5,-10,-31,-19,"brick",10);Ve(-27.5,-18.5,19,22,"brick",10);Ve(10,27.5,-31,-24,"concrete",9);Ve(10,27.5,18,22,"brick",9);for(let n of Vr){let t=n.z-n.size/2,e=n.z+n.size/2,i=n.side<0,r=i?-18.5:10,s=i?-10:18.5,o=Math.max(n.z-7,i?-19:-24),a=Math.min(n.z+7,i?19:18);if(n.id==="pharm"){Ve(10,18.5,o,X.storeNorth,"shop"),Ve(X.back,18.5,X.storeNorth,t,"rear");for(let[c,l]of[[10,10.51],[12.58,14.38],[17.36,18.5]])Ve(c,l,X.storeSouth,t,"partition");Ve(10,18.5,e,X.north,"partition"),Ve(10,18.5,X.south,a,"shop"),Ve(X.end,18.5,X.north,X.south,"rear",4.06)}else if(n.id==="auto"){for(let[c,l]of[[r,Ft.x-Ft.width/2],[Ft.x+Ft.width/2,s]])Ve(c,l,t-.29,t,"partition"),Ve(c,l,e,e+.29,"partition");for(let[c,l]of[[r,r+.36],[s-.36,s]])Ve(c,l,9.05,t,"shop"),Ve(c,l,e,Ft.back,"shop",5);Ve(r,s,Ft.back-.3,Ft.back,"concrete",5)}else if(n.id==="rialto")Ve(r,s,o,t,"stairwell"),Ve(r,s,e,a,"partition");else for(let c of[!0,!1]){if(!c&&n.id==="garage")continue;let l=i===c?s-.34:r;Ve(l,l+.34,o,t,c?"shop":"rear"),Ve(l,l+.34,e,a,c?"shop":"rear")}}Ve(-18.5,-10,-5.04,-4.75,"partition");Ve(-18.5,-10,8.75,9.05,"partition");Ve(10,18.5,-10.16,-9.8,"partition");Ve(10,18.5,3.75,4.08,"partition");var Rs={kind:"jukebox",x:-14.3,z:8.26,w:1.12,d:.83,h:1.96},Hr=[...xo,...W0,{kind:"counter",x:-16.4,z:-1.94,w:1.12,d:4.56,h:1.22},{kind:"shelf",x:-14.38,z:-4.48,w:6.88,d:.53,h:2.45},{kind:"booth",x:-11.52,z:-1.96,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-11.52,z:6.12,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-17.02,z:6.12,w:2.14,d:3.17,h:1.31},Rs,{kind:"desk",x:14.13,z:1.24,w:4.71,d:1.14,h:1.25},{kind:"mail",x:14.19,z:3.43,w:5.6,d:.55,h:2.7},{kind:"sofa",x:14.35,z:-8.91,w:3.55,d:1.1,h:1.16},{kind:"table",x:14.25,z:-6.88,w:1.9,d:1,h:.67},...[11.43,17.05].flatMap(n=>[-6.02,-.06].map(t=>({kind:"column",x:n,z:t,w:.78,d:.78,h:4.2}))),...[17.7,24.55].flatMap(n=>[-21.2,-12.6].map(t=>({kind:"pillar",x:n,z:t,w:.95,d:.95,h:4.35}))),{kind:"island",x:22.74,z:-3.2,w:3.5,d:6.9,h:3.46},{kind:"crate",x:26.38,z:5.9,w:2.06,d:3.14,h:1.56},{kind:"crate",x:-26.35,z:-7.8,w:2.14,d:3.2,h:1.56},{kind:"crate",x:-19.78,z:8.25,w:2.46,d:2.7,h:1.56},{kind:"crate",x:-23.75,z:4.1,w:1.82,d:1.77,h:1.56}],X0=[...[-8.4,0,8.4].flatMap(n=>[-30.4,21.4].map(t=>({x:n,z:t}))),...[-9.35,9.35].flatMap(n=>[-21,-6,12].map(t=>({x:n,z:t}))),{x:-26.7,z:-18.3},{x:-26.8,z:17.8},{x:-27,z:0},{x:26.7,z:-22.75},{x:26.7,z:16.6},{x:26.7,z:1.5}],an=(n,t=0)=>t<-1.7?.15:Math.max(0,Math.min(.15,(Math.abs(n)-6.1)*.25));function q0(n){let t=Rs.x-n.x,e=Rs.z-Rs.d/2-n.z;return!n.climb&&n.y>=0&&n.y<.75&&e>0&&Math.hypot(t,e)<=2.36&&Math.sin(n.yaw)*t-Math.cos(n.yaw)*(e+.22)>.67*Math.hypot(t,e+.22)&&n.pitch<.69&&n.pitch>-1.33}var Wc=class{constructor(t,e){K(this,"media");K(this,"sound");K(this,"mixer");K(this,"analyser");K(this,"bins",new Uint8Array(128));K(this,"serial",0);K(this,"requested",!1);K(this,"active",!1);K(this,"volume",.6);K(this,"level",0);K(this,"failed",!1);this.media=t,this.sound=e,t.onended=()=>{t.ended&&this.stop()},t.onerror=()=>{this.requested&&t.error&&this.fault()}}get engaged(){return this.requested}get playing(){return this.active&&this.requested&&!this.media.paused&&this.media.readyState>=2}get time(){return this.requested?this.media.currentTime:0}get duration(){return this.media.duration||0}get muted(){return this.volume===0||this.sound.muted||!this.sound.volume}get action(){return this.failed?"Retry jukebox":this.engaged?this.playing?"Stop jukebox":"Cancel loading":"Play jukebox"}connect(){let t=this.sound.ctx;if(!(!t||!this.sound.master||this.mixer))try{let e=t.createGain(),i=t.createAnalyser();i.fftSize=256,i.minDecibels=-68,i.maxDecibels=-8,i.smoothingTimeConstant=.42,t.createMediaElementSource(this.media).connect(i).connect(e).connect(this.sound.master),this.analyser=i,this.mixer=e}catch{}}mix(t){this.volume=t,this.mixer&&this.sound.ctx?this.mixer.gain.setTargetAtTime(.42*t,this.sound.ctx.currentTime,.025):(this.media.muted=this.muted,this.media.volume=t*this.sound.volume*.42)}toggle(){if(this.requested){this.stop();return}this.failed=!1,this.requested=!0,this.start()}setActive(t){t!==this.active&&(this.active=t,this.requested&&(t?this.start():(this.serial++,this.media.pause())))}start(){if(!this.active)return;let t=++this.serial,e=this.media;this.sound.start(),(!e.getAttribute("src")||e.error)&&(e.src=e.dataset.track),this.connect(),this.mixer&&(e.muted=!1,e.volume=1,this.mixer.gain.value=.42*this.volume),this.mix(this.volume);try{e.play().catch(()=>{t===this.serial&&this.fault()})}catch{this.fault()}}fault(){this.stop(),this.failed=!0}stop(){this.serial++,this.requested=!1,this.failed=!1,this.media.pause(),this.media.currentTime&&(this.media.currentTime=0),this.level=0}pulse(){if(!this.playing||!this.analyser)return 0;this.analyser.getByteFrequencyData(this.bins);let t=(this.bins[0]+this.bins[1]+this.bins[2])/765,e=Math.max(0,Math.min(1,(t-.41)*2.6));return this.level+=(e-this.level)*(e>this.level?.82:.32),this.level}};var Tt=4.06,Zc=3.28,Sn=7.51,Wr=10.35,u1=9.14,Gr=[{side:-1,z:2,name:"Night Owl Dispatch"},{side:1,z:11,name:"Pharmacy Stockroom"}],yr={x:-14.22,z:2,y:Tt},Kn={x:4.35,z:-1.68};function Ji(n){if(n.x>Wr-.23&&n.x<=X.back&&n.z>=X.stockNorth&&(n.z<=X.north||n.z<=X.south&&n.x>=X.end))return Gr[1];if(-n.x>Wr-.23&&-n.x<16.12&&Math.abs(n.z-Gr[0].z)<4.14)return Gr[0]}function Ra(n,t,e,i,r,s,o){return{x:n,z:t,w:e,d:i,h:r,host:{x:n,z:t,w:e,d:i,h:r,kind:s},label:o}}var Ps=[-1,1].map(n=>Ra(n*(Sn+Wr)/2,-4.5,Wr-Sn,53,Tt,"awning","Awning")),Pa=[Ra(-13.1,2,6,8.2,Tt,"office",Gr[0].name),Ra((10.1+X.back)/2,(X.stockNorth+X.south)/2,X.back-10.1,X.south-X.stockNorth,Tt,"office",Gr[1].name)],Ia=[{x:(10+X.back)/2,z:(X.stockNorth+X.north)/2,w:X.back-10,d:X.north-X.stockNorth,h:Tt},{x:(X.end+X.back)/2,z:on,w:X.back-X.end,d:X.south-X.north,h:Tt}],nd=(X.end-X.start)/X.steps,Kc=Array.from({length:X.steps},(n,t)=>({x:X.start+(t+.5)*nd,z:on,w:nd,d:X.south-X.north,h:Tt*(t+1)/X.steps})),La=n=>Math.max(0,Math.min(Tt,(n-X.start)*Tt/(X.end-X.start))),f1=Ra((X.start+X.end)/2,on,X.end-X.start,X.south-X.north,Tt,"stairs","Pharmacy stairs");function od(n){return{...f1,h:La(n)}}var Is=[{side:-1,z:-26,count:5,name:"North End"},{side:-1,z:2,count:5,name:"Night Owl"},{side:-1,z:16,count:3,name:"East End Auto"},{side:1,z:-16,count:3,name:"Parking"},{side:1,z:11,count:3,name:"Pharmacy"}].map(n=>({...n,floors:Array.from({length:n.count},(t,e)=>Ra(n.side*(Sn+Wr)/2,n.z,Wr-Sn,5.88,Tt+(e+1)*Zc,"escape",n.name+" \xB7 L"+(e+2)))})),ad=[...Ps,...Pa,...Is.flatMap(n=>n.floors)],$i=Is.flatMap(n=>{let t=Ps.find(e=>e.x*n.side>0);return n.floors.map((e,i)=>{let r=i%2===0?-1:1,s=n.side*u1,o=n.z+r*1.86,a=i===0?t:n.floors[i-1],c={x:s,z:o,w:1.26,d:1.34,h:e.h},l=o+r*.55,h=n.z+r*.77;return{tower:n,index:i+1,dir:r,x:s,z:o,plane:l,approach:h,low:a,high:e,side:n.side,hole:c}})}),bo=new Map([[Pa[1],Ia]]);for(let n of $i){let{high:t,hole:e}=n,i=t.x-t.w/2,r=t.x+t.w/2,s=t.z-t.d/2,o=t.z+t.d/2,a=e.x-e.w/2,c=e.x+e.w/2,l=e.z-e.d/2,h=e.z+e.d/2,f=(u,p,x,b)=>({x:(u+p)/2,z:(x+b)/2,w:p-u,d:b-x,h:t.h});bo.set(t,[f(i,r,s,l),f(i,r,h,o),f(i,a,l,h),f(c,r,l,h)])}var cd=(n,t,e)=>Math.abs(n.x-t.x)<t.w/2+e-1e-6&&Math.abs(n.z-t.z)<t.d/2+e-1e-6;function yo(n,t,e=n.y){if(Ke(n)||e<Tt-1e-5||Math.abs(n.x)<Sn-t)return;let i;for(let r of ad)r.h<=e+1e-5&&Math.abs(n.x-r.x)<r.w*.5+t&&Math.abs(n.z-r.z)<r.d*.5+t&&(!bo.has(r)||bo.get(r).some(s=>cd(n,s,t)))&&(!i||i.h<r.h||r.host.kind==="office")&&(i=r);return i}function id(n){let t=n.x<0?-1:1;return Is.filter(e=>e.side===t).reduce((e,i)=>Math.abs(e.z-n.z)<Math.abs(i.z-n.z)?e:i)}function Jc(n){let t=$f(n)??I0(n);if(t)return t;if(n.x<-10&&n.x>-18.5&&n.y<Tt&&n.z>9.05){if(n.z<Ft.parts)return"East End \xB7 Parts";if(n.z>Ft.bay)return"East End \xB7 Lift bay"}if(Ke(n))return"Pharmacy stairs";if(n.y<Tt&&n.x>10&&n.x<=X.back&&n.z>X.storeNorth&&n.z<X.storeSouth)return"Pharmacy";if(n.climb?.ride)return n.climb.ride.ladder.tower.name+" \xB7 Ladder";if(n.y>=Tt-.001)return Ji(n)?.name??yo(n,.32)?.label}function ld(n,t){return{x:n.x,z:n.approach,surface:t?n.high:n.low,ride:{ladder:n,up:t}}}function K0(n,t){if(!n.grounded||n.climb||n.y<Tt-.001)return null;for(let e of $i){let i=Math.abs(n.y-e.low.h)<.01;if(!i&&Math.abs(n.y-e.high.h)>.01)continue;let r=(n.z-e.tower.z)*e.dir;if(!(-Math.cos(t)*e.dir<.56||Math.abs(n.x-e.x)>.64||r<.28||r>2.13))return ld(e,i)}return null}var Y0=n=>{let t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)};function hd(n){let t=n.climb,{ladder:e}=t.ride,i=t.progress,r=Y0(i/.2),s=Y0((i-.8)/.2);n.x=t.from.x+(e.x-t.from.x)*r,n.z=t.from.z+(e.z-t.from.z)*r+(t.z-e.z)*s;let o=Y0((i-.21)/.58);n.y=t.from.y+(t.surface.h-t.from.y)*o+.045*Math.sin(Math.PI*i)}function ud(n,t,e,i){let r=Math.sign(n.x),s=Math.hypot(t,e);if(t*r<.32*s||!s||n.y>=Tt||n.y<2.25)return null;let o=Sn-.32-Math.abs(n.x);if(o<-.03||o>i*t*r/s)return null;let a=n.z+Math.max(0,o+.27)*e/(t*r);return a<Se.north+.34||a>Se.south-.34?null:{x:r*(Sn+.52),z:a,surface:Ps[r===1?1:0]}}var _o=[],J0=[];function cn(n,t,e,i,r,s=3.75,o=30){_o.push({x:n*(t+e)*.5,z:(i+r)*.5,w:e-t,d:r-i,h:o,bottom:s})}for(let{side:n,z:t}of Gr){if(cn(n,10,10.45,-31,t-1.28,3.75,Tt+2.8),cn(n,10,10.45,t+1.28,22,3.75,Tt+2.8),n>0?cn(n,10,18.5,-31,22,Tt+2.8):(cn(n,10,18.5,-31,-19,Tt+2.8),cn(n,10,18.5,-5,22,Tt+2.8),cn(n,10,18.5,-19,-5,11.1)),n===1){cn(1,10.38,18.5,-31,X.stockNorth),cn(1,10.38,18.5,X.south,22),cn(1,X.back,18.5,X.stockNorth,X.south),cn(1,10.38,X.end,X.rail,X.north,Tt,Tt+1.16),cn(1,10.38,X.front,X.north,X.south),cn(1,X.front,X.back,X.stockNorth,X.stockNorth+.76,Tt,Tt+2.46);continue}cn(n,10.38,18.5,-31,-19),cn(n,10.38,18.5,-5,t-3.96),cn(n,10,10.55,-19,-5,Tt+2.8),cn(n,10.38,18.5,t+3.96,22),cn(n,15.87,18.5,t-3.96,t+3.96),cn(n,14.76,15.9,t-2.31,t+2.31,Tt,Tt+1.05);for(let e of[-1,1])cn(n,11.36,15.28,t+e*3.53-.44,t+e*3.53+.44,Tt,Tt+2.53)}for(let n of ad)for(let t of bo.get(n)??[n])J0.push({...t,bottom:n.h-(n.host.kind==="awning"?1.12:.16)});for(let n of $i){_o.push({x:n.x,z:n.plane,w:1.06,d:.074,bottom:n.low.h,h:n.high.h+.91});for(let t of[-1,1])_o.push({x:n.x+t*n.hole.w/2,z:n.z,w:.056,d:n.hole.d,bottom:n.high.h,h:n.high.h+.88})}var qc=[..._o,...J0];function fd(n){if(n.climb?.ride)return 32;if(Ke(n))return Tt+2.72;if(n.y<Tt-.001)return 1/0;if(Ji(n))return Tt+2.72;for(let t of J0)if(t.h>n.y+.01&&Math.abs(t.x-n.x)<=t.w*.5+.12&&Math.abs(t.z-n.z)<=t.d*.5+.12)return t.h-.23;return 32}function dd(n,t,e,i){let r=n.x,s=n.z,o=yo(n,i),a=o?.host.kind==="escape"&&n.y-o.h<.95?o:void 0,c=l=>n.y<l.h-1e-4&&n.y+1.56>l.bottom&&Math.abs(n.x-l.x)<l.w/2+i-1e-6&&Math.abs(n.z-l.z)<l.d/2+i-1e-6;n.x+=t,a&&Math.abs(n.x)<Sn+i&&(n.x=Math.sign(r)*(Sn+i)),qc.some(c)&&(n.x=r),n.z=Math.max(Se.north+i,Math.min(Se.south-i,n.z+e)),a&&Math.abs(n.z-a.z)>a.d/2-i&&(n.z=a.z+Math.sign(n.z-a.z)*(a.d/2-i)),qc.some(c)&&(n.z=s)}function rd(n,t){return{x:n.x,z:n.approach,board:ld(n,t),fromY:t?n.low.h:n.high.h}}function $0(n,t){let i=t.filter(r=>r.x*n.x>0).reduce((r,s)=>Math.abs(r.z-n.z)<Math.abs(s.z-n.z)?r:s);return{x:i.x-Math.sign(i.x)*(i.w/2+.49),z:i.z,roof:i}}function d1(n,t,e){let{x:i,z:r,roof:s}=$0(t,e),o=n.grounded&&e.find(a=>n.x*t.x>0&&Math.abs(a.h-n.y)<.02&&cd(n,a,.27));if(o){let a=Math.sign(o.x);return{x:o.x+a*.51,z:o.z,fromY:o.h,board:{x:a*(Sn+.52),z:o.z,surface:Ps[a>0?1:0],leap:!0}}}return{x:i,z:r,fromY:0,board:{x:s.x,z:s.z,surface:s}}}function p1(n,t){let e=Ji(n),i=Ji(t),r=e??i;if(!r||e===i)return t;let s=!!e,o=r.side;return Math.abs(n.z-r.z)>.58?{x:o*(s?11.48:8.85),z:r.z}:{x:o*(s?8.85:11.48),z:r.z}}var pd={x:X.start+1,z:on},Z0={x:(X.end+X.back)/2,z:on},Yc={x:Z0.x,z:11.7},sd=n=>n.x>=X.end&&n.z>X.rail-.42,j0=n=>Ji(n)===Gr[1]||Ke(n)?pd:null;function m1(n,t){return sd(n)&&t.x<X.end+.34||sd(t)&&n.x<X.end+.34?Yc:t}function Xc(n,t){let e=p1(n,t);if(Ji(n)===Gr[1])return m1(n,e);if(Ji(n))return e;let i=Math.sign(n.x)*8.03;return Math.abs(e.z-n.z)>1.02?Math.abs(n.x-i)>.18?{x:i,z:n.z}:{x:i,z:e.z}:e}function md(n,t,e){let i=t.climb??t,r=t.climb?.surface.h??t.y,s=r>=Tt-.001?yo({x:i.x,z:i.z,y:r},.32):void 0,o=n.y>=Tt-.001?yo(n,.27):void 0,a=Ke(i);if(Ke(n))return a?i:s&&s.x>0?Z0:{x:9.42,z:on};if(!o)return s?j0(i)??d1(n,i,e):null;if(o===Pa[1]&&(!s||s.x<0))return n.x<X.end+.34&&n.z<X.rail?Yc:n.z<X.north+.46?Z0:a?i:pd;if(o===Ps[1]&&a)return Xc(n,Yc);let c=id(n),l=Math.round((o.h-Tt)/Zc),h=s&&s.x*n.x>0,f=h&&s.host.kind==="escape"?id(s):null;if(l>0&&(!h||f!==c||s.h<o.h))return rd($i.find(u=>u.tower===c&&u.index===l),!1);if(!h)return Xc(n,{x:Math.sign(n.x)*6.26,z:5.35});if(f&&s.h>o.h){let u=rd($i.find(p=>p.tower===f&&p.index===l+1),!0);return l?u:Xc(n,u)}return l?i:Xc(n,i)}var Fi=window.dcStartup,Da=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0||new URLSearchParams(location.search).get("touch")==="1",Q0=new URLSearchParams(location.search).get("low")==="1",Ls=Da||Q0;async function ji(n,t){if(Fi.stopped())throw new Error("Startup interrupted");if(Fi.status(n,t),await new Promise(e=>setTimeout(e,20)),Fi.stopped())throw new Error("Startup interrupted")}var vo=n=>{let t=Math.min(1,Math.max(n,0));return t*t*(3-2*t)},$c=class{constructor(){K(this,"sewerRelease",!1);K(this,"sewer",0);K(this,"ladder");K(this,"cover",0);K(this,"hatchOpening",!1);K(this,"hatchProgress",0);K(this,"released",!1);K(this,"door",0);K(this,"height",0);K(this,"destination",0);K(this,"travel",0);K(this,"riding",!1);K(this,"opening",!1);K(this,"tunnel",0)}get sewerOpen(){return this.sewer===1}get hatchOpen(){return this.hatchProgress===1}nearHatch(t){return t.y===0&&t.x>=bt.lip-2.35&&t.x<=bt.lip+.09&&vi(t.z)}get linked(){return this.tunnel===1}get busy(){return this.travel>0}docked(t){return!this.busy&&this.height===t&&this.door===1}get barriers(){let t=jf.filter(e=>!this.docked(e.bottom));return this.hatchOpen||t.push(Kf),this.sewerOpen||t.push(...Br),this.cover<1&&t.push({x:Be.x,z:Be.z,w:1.23,d:1.23,h:-.11,bottom:-.24,kind:"wall"}),this.linked?t:t.concat(br)}action(t){if(t.climb||!t.grounded||this.busy||this.ladder)return"";if(t.y===-4.6&&!this.sewerRelease&&xr.some(i=>Math.abs(t.x-i.x)<1.26&&Math.abs(t.z-i.z)<2.1))return"Unlock sewer";if(this.sewerOpen&&Math.hypot(t.x-Be.x,t.z-Be.z)<1.49){if(t.y===-4.6&&t.x<-4.85)return"Climb up";if(t.y===0)return"Climb down"}if(!this.hatchOpening&&t.y===-4.6&&t.x>=bt.bottom-.02&&t.x<bt.bottom+1.58&&vi(t.z)||!this.hatchOpening&&this.nearHatch(t))return"Open hatch";let e=Xt(t)?-4.6:0;return e===-4.6&&!this.opening&&t.x<=-10&&t.x>=-12.35&&Math.abs(t.z-jt.z)<1.8?"Unlock tunnel":!Es(t.z)||t.x>jt.front+2.35||t.y!==e?"":this.released?this.door<1?"":e!==this.height?"Call lift":t.x>jt.front-.72?"":e===0?"Ride to B1":"Ride to alley":"Unlock shutter"}hint(t){if(this.ladder)return this.ladder.up?"\u2191 Mercer Street":"\u2193 Sewer access";if(!this.sewerOpen&&t.y===0&&Math.hypot(t.x-Be.x,t.z-Be.z)<1.48)return"Release from B1 or Rialto";if(!this.sewerOpen&&Xt(t)&&!Mi(t)){for(let e of xr)if(Math.abs(t.x-e.x)<1.25&&Math.abs(t.z-e.z)<2.1)return this.sewerRelease?"Opening sewer gates":"Locked \xB7 "+e.label}return this.nearHatch(t)&&this.hatchOpening?this.hatchOpen?"\u2193 Rialto storage":"Opening hatch":t.y===0&&t.x>bt.lip&&t.x<bt.wall&&Math.abs(t.z-bt.z)<2.75&&!this.hatchOpening?"Hatch \xB7 Approach from alley":!this.linked&&Gc(t)?this.opening?"Unlocking\u2026":"Locked \xB7 Release at B1":this.opening&&!this.linked?"Releasing both doors":!Es(t.z)||t.x>jt.front+2.35||t.climb?"":this.busy?(this.riding?"":"Calling \xB7 ")+(this.destination===0?"\u2191 Service Alley":"\u2193 B1 \xB7 Utilities"):this.released&&this.door<1?"Opening shutter":this.docked(Xt(t)?-4.6:0)&&t.x>jt.front-.72?"Step into lift":""}use(t){let e=this.action(t);if(!e)return!1;if(e==="Unlock sewer")this.sewerRelease=!0;else if(e==="Climb up"||e==="Climb down"){let{x:i,z:r,yaw:s,pitch:o}=t;this.ladder={up:e==="Climb up",time:0,x:i,z:r,yaw:s,pitch:o},this.riding=!0}else e==="Open hatch"?this.hatchOpening=!0:e==="Unlock shutter"?this.released=!0:e==="Unlock tunnel"?this.opening=!0:(this.riding=t.x<jt.front,this.destination=this.height===0?-4.6:0,this.travel=3.25);return!0}step(t,e){this.sewerRelease&&(this.sewer=Math.min(1,this.sewer+t/1.05));let i=this.ladder;if(i){i.time+=t;let o=Math.min(1,i.time/2.65),a=vo(o/.19),c=vo((o-.81)/.19),l=vo((o-.19)/.62),h=i.up?Math.PI/2:-Math.PI/2;return this.cover=Math.min(a,1-c),e.x=i.x+(Be.x-i.x)*a+(i.up?1.12:-1.14)*c,e.z=i.z+(Be.z-i.z)*a,e.y=-4.6*(i.up?1-l:l),e.yaw=i.yaw+Math.atan2(Math.sin(h-i.yaw),Math.cos(h-i.yaw))*a,e.pitch=i.pitch*(1-a)+(i.up?1.24:-1.31)*(a-c)-.08*c,e.vy=e.moving=0,e.grounded=o===1,o===1?(this.riding=!1,this.ladder=void 0,this.cover=0,!0):!1}if(this.hatchOpening&&(this.hatchProgress=Math.min(1,this.hatchProgress+t/.87)),this.opening&&(this.tunnel=Math.min(1,this.tunnel+t/1.12)),!this.busy)return this.released&&(this.door=Math.min(1,this.door+t/.92)),!1;this.travel=Math.max(0,this.travel-t);let r=3.25-this.travel;this.door=1-vo(r/.6)+vo((r-2.65)/.6);let s=this.destination===0?-4.6:0;return this.height=s+(this.destination-s)*vo((r-.6)/2.05),this.riding&&(e.y=this.height,e.moving=0,e.vy=0,e.grounded=!0),this.busy?!1:(this.riding=!1,this.door=1,!0)}};var $e=(n,t,e)=>Math.max(t,Math.min(e,n)),qr=[{kind:"car",x:14.03,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:21.33,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:26.02,z:11.63,w:2.15,d:4.7,h:1.5},{kind:"bin",x:-26.45,z:11.76,w:1.65,d:3.3,h:1.4},{kind:"bin",x:19.54,z:5.47,w:1.65,d:3.3,h:1.4},{kind:"truck",x:4.35,z:1.2,w:2.55,d:5.75,h:2.55},{kind:"wreck",x:-3.65,z:-8.6,w:2.2,d:4.9,h:1.52},{kind:"car",x:-5.1,z:8.6,w:2.15,d:4.7,h:1.5},{kind:"car",x:5,z:-20.8,w:2.15,d:4.7,h:1.5},{kind:"wreck",x:4.9,z:17.3,w:2.2,d:4.9,h:1.5},{kind:"truck",x:-4.9,z:-25,w:2.55,d:5.75,h:2.55},{kind:"divider",x:2.6,z:-10.4,w:4.2,d:.66,h:.86},{kind:"divider",x:-.5,z:-22.5,w:3.5,d:.66,h:.86},{kind:"divider",x:-.5,z:18.7,w:4,d:.66,h:.86},{kind:"bin",x:-8.94,z:-2.6,w:1.65,d:3.3,h:1.4},{kind:"bin",x:-19.48,z:-6,w:1.65,d:3.3,h:1.4}],Yr=[[-7.12,15],[7.12,7.35],[-7.12,-2],[7.12,-10.1],[-7.12,-18.6],[7.12,-26]],Qi=[...qr,Zf,...Yr.map(([n,t])=>({x:n,z:t,w:.4,d:.4,h:8,kind:"pole"})),...Cs.map(n=>({...n,kind:n.finish==="stairwell"?"stairwell":"wall"})),...Hr];function Je(n,t,e,i){return Math.abs(n-i.x)<i.w/2+e&&Math.abs(t-i.z)<i.d/2+e}var g1={crate:"Crate",bin:"Dumpster",counter:"Counter",desk:"Front desk",divider:"Barrier",sofa:"Sofa",table:"Table"},Xr=Qi.flatMap(n=>{let{x:t,z:e,w:i,d:r,kind:s}=n;function o(a,c,l,h){return{host:n,x:t,z:e+(a+c)*.5,w:i,d:c-a,h:l,label:h}}return s==="car"?[o(-r/2,-.87,.925,"Hood"),o(-.87,1.14,1.51,"Car roof"),o(1.14,r/2,.978,"Trunk")]:s==="truck"?[o(-r/2,-.89,2.63,"Van roof"),o(-.89,1.23,2.31,"Cab roof"),o(1.23,r/2,1.404,"Hood")]:[{...n,host:n,label:g1[s]??""}]}),Ds=[...[...Ea,...z0,..._a,...ma,...xa,...ba].map(n=>({...n,host:n,h:n.kind==="wall"?n.h:-4.6+n.h,label:n.kind==="crate"?"Crate":""})),...ga.flatMap(n=>{let t=n.side?-1:1;return[[-1.745,1.21,.978,"Trunk"],[-.135,2.01,1.51,"Car roof"],[1.61,1.48,.925,"Hood"]].map(([e,i,r,s])=>({host:n,x:n.x+t*Number(e),z:n.z,w:Number(i),d:n.d,h:-4.6+Number(r),label:String(s)}))})],x1=Xr.filter(n=>n.label),Dn=1e-6;function Mo(n,t,e,i,r){let s=(i.x-i.w/2-r-n.x)*t,o=(i.x+i.w/2+r-n.x)*t,a=(i.z-i.d/2-r-n.z)*e,c=(i.z+i.d/2+r-n.z)*e,l=Math.max(0,Math.min(s,o),Math.min(a,c));return l<=Math.min(Math.max(s,o),Math.max(a,c))?l:1/0}function ri(n,t,e,i=0){let r=1/(t.x-n.x||1e-9),s=1/(t.z-n.z||1e-9);if(Xt(n)||Xt(t)){if(Xt(n)!==Xt(t)){let o=Xt(n)?t:n,a=Xt(n)?n:t;return o.x<=bt.lip&&a.x>bt.lip&&a.x<bt.bottom&&vi(n.z,e)&&vi(t.z,e)?!0:o.x>=26.85&&a.x>=Jt.edge&&kr(n.z,e)&&kr(t.z,e)}for(let o of Ds)if(!(o.label&&i<0&&o.h<=i)&&Mo(n,r,s,o,e)<=1)return!1;return!0}if(sn(n)||sn(t)){for(let o of Bc)if(o.h>i+1&&o.bottom<i+1&&Mo(n,r,s,o,e)<=1)return!1;return!0}if(i>=Tt){for(let o of _o)if(o.bottom<=i+1.42&&o.h>i&&Mo(n,r,s,o,e)<=1)return!1;return!0}for(let o of i>0?Xr:Qi)if(o.h>i&&Mo(n,r,s,o,e)<=1)return!1;return!0}function Ua(n,t,e=1/0){if(Xt(n)){let s;for(let o of Ds)o.label&&o.h<=e+Dn&&o.h>(s?.h??-4.6)&&Je(n.x,n.z,t-Dn,o)&&(s=o);return s}let i=Gf(n);if(i)return i;if(Ke(n))return od(n.x);if(e>=Tt&&Number.isFinite(e)){let s=yo({...n,y:e},t);if(s)return s}let r;for(let s of x1)s.h<=e+Dn&&s.h>(r?.h??0)&&Je(n.x,n.z,t-Dn,s)&&(r=s);return r}function So(n,t){return!n.label||n.h>t+Dn}function Na(n,t,e,i,r,s=!1){if(Mi(n)||r?.hatchOpen&&n.x<=bt.lip+.055&&n.x+t>bt.lip&&vi(n.z,i)&&n.y>=0){n.x+=t,n.z=$e(n.z+e,bt.z-bt.half+i,bt.z+bt.half-i),n.y=Vc(n.x),n.grounded=!0,n.vy=0;return}if(n.x+t<jt.front+i&&Es(n.z,i)&&s&&r?.docked(Xt(n)?-4.6:0)){n.x=Math.max(jt.back+i,n.x+t),n.z=$e(n.z+e,jt.z-jt.half+i,jt.z+jt.half-i);return}if(Xt(n)){let c=Zn(n);if(n.x=Math.max(jt.front+i,n.x+t),!r?.hatchOpen&&vi(n.z)&&n.x<bt.bottom&&n.x>bt.lip&&(n.x=bt.bottom),!r?.linked)for(let h of br)Je(n.x,n.z,i-Dn,h)&&(n.x=h.x+Math.sign(n.x-h.x)*(h.w/2+i));if(n.x<Jt.edge&&kr(n.z,i)&&n.y>-1.7&&c>-1.7){(n.grounded||n.y<0)&&(n.y=0),gd(n,0,e,i);return}for(let h of Ds)So(h,n.y)&&Je(n.x,n.z,i-Dn,h)&&(n.x=h.x+Math.sign(n.x-h.x)*(h.w/2+i));n.z+=e;for(let h of Ds)So(h,n.y)&&Je(n.x,n.z,i-Dn,h)&&(n.z=h.z+Math.sign(n.z-h.z)*(h.d/2+i));if(!r?.sewerOpen)for(let h of Br)Je(n.x,n.z,i-Dn,h)&&(n.z=h.z+Math.sign(n.z-h.z)*(h.d/2+i));if(!r?.linked)for(let h of br)Je(n.x,n.z,i-Dn,h)&&(n.z=h.z+Math.sign(n.z-h.z)*(h.d/2+i));F0(n,i,!0);let l=Zn(n);(n.grounded&&n.y<=c+Dn||n.y<l)&&(n.y=l,n.vy=0,n.grounded=!0);return}if(Wf(n,t,e,i))return;let a=Ke(n);if(a?(n.x+=t,n.z=$e(n.z+e,X.north+i,X.south-i)):n.y>=Tt?dd(n,t,e,i):gd(n,t,e,i),a||Ke(n)){let c=La(n.x);(n.grounded||n.y<=c)&&(n.y=c,n.vy=0,n.grounded=!0)}}function gd(n,t,e,i){let{north:r,east:s,west:o}=Se,a=n.x,c=n.z,l=()=>n.y>.36&&n.z>=Ft.bay&&n.x<-10&&Ca.some(f=>n.y+1.6>f.bottom&&Je(n.x,n.z,i,f)),h=kr(n.z,i);n.x=$e(n.x+t,o+i,h?s+.25:s-i),l()&&(n.x=a),n.y>1.56&&Math.abs(n.x)<10&&Math.abs(n.x)>Sn-i&&(n.x=Math.sign(n.x)*(Sn-i));for(let f of Xr)So(f,n.y)&&Je(n.x,n.z,i-Dn,f)&&(n.x=f.x+(n.x>f.x?1:-1)*(f.w/2+i));if(n.x>s-i){n.z=$e(n.z+e,Jt.top-Jt.half+i,Jt.top+Jt.half-i),n.x>=s&&n.grounded&&(n.y=Zn(n));return}n.z=$e(n.z+e,r+i,Aa(n.x)-i),l()&&(n.z=c);for(let f of Xr)So(f,n.y)&&Je(n.x,n.z,i-Dn,f)&&(n.z=f.z+(n.z>f.z?1:-1)*(f.d/2+i))}function za(n,t,e,i=.32,r=.83,s=1.68){if(Mi(n)||n.y>=Tt||Ke(n)||sn(n))return null;let o=Xt(n)?Ds:Xr,a=Xt(n)?null:ud(n,t,e,r);if(a&&a.surface.h-n.y<=s)return a;let c=Math.hypot(t,e);if(c<.001)return null;t/=c,e/=c;let l=1/(t||1e-9),h=1/(e||1e-9),f,u=r;for(let d of o){if(!So(d,n.y))continue;let g=Mo(n,l,h,d,i-Dn);g<u&&(f=d,u=g)}if(!f?.label||f.h-n.y>s+Dn)return null;let p=f,x=(d,g,w)=>d+$e(w-d,-Math.max(0,g/2-i-.055),Math.max(0,g/2-i-.055)),b=x(p.x,p.w,n.x+t*(u+i+.39)),m=x(p.z,p.d,n.z+e*(u+i+.39));if((b-n.x)*t+(m-n.z)*e<.48*Math.hypot(b-n.x,m-n.z)||!Xt(n)&&(b<Se.west+i||b>Se.east-i||m<Se.north+i||m>Se.south-i))return null;for(let d of o)if(!(d===p||!So(d,n.y))&&Mo(n,1/(b-n.x||1e-9),1/(m-n.z||1e-9),d,i-Dn)<=1)return null;return{x:b,z:m,surface:p}}function Qc(n,t,e){n.climb={...t,from:{x:n.x,y:n.y,z:n.z},progress:0,duration:e},n.grounded=!1,n.vy=0}var jc=n=>{let t=$e(n,0,1);return t*t*(3-2*t)};function tu(n,t){let e=n.climb;e.progress=Math.min(1,e.progress+t/e.duration);let i=e.progress;if(e.leap){let r=jc(i);n.x=e.from.x+(e.x-e.from.x)*r,n.z=e.from.z+(e.z-e.from.z)*r,n.y=e.from.y+(e.surface.h-e.from.y)*jc(i/.79)+.34*Math.sin(i*Math.PI)}else if(e.ride)hd(n);else{let r=jc((i-.33)/.67);n.x=e.from.x+(e.x-e.from.x)*r,n.z=e.from.z+(e.z-e.from.z)*r,n.y=e.from.y+(e.surface.h-e.from.y)*jc(i/.72)+.064*Math.sin(i*Math.PI)}return i<1?!1:(n.y=e.surface.h,n.climb=null,n.grounded=!0,n.vy=0,!0)}function xd(n){if(n.x<jt.front+.4&&Es(n.z))return Zn(n)+2.64;if(Xt(n))return Math.min(2.81,Zn(n)+3.59);let t=sn(n);if(t)return t===5&&n.z>-12?7.24:10.96;let e=fd(n);if(e!==1/0)return e+an(n.x,n.y);if(n.x>9.5&&n.x<10.58&&(n.z>=X.storeNorth&&n.z<=X.storeSouth||n.z>=X.north&&n.z<=X.south))return 2.6;let i=Ki(n);if(i===4&&n.z>Ft.bay){let r=3.15;for(let s of Ca)Je(n.x,n.z,.325,s)&&(r=Math.min(r,s.bottom+an(n.x,n.y)-.065));return r}return i===6?2.82:i===5||i===1?2.62:i!==0&&i!==7&&i!==3?2.76:i===0&&Math.abs(n.x)>7.33?2.98:30}function bd(n,t){return Math.max(.89,Math.min(t,xd(n)-an(n.x,n.y)-n.y))}function tl(n,t,e){let i=n.y;n.vy-=18*t,n.y+=n.vy*t;let s=Ua(n,e,i)?.h??Zn(n),o=Math.max(s,xd(n)-1.58);n.y>o&&n.vy>0&&(n.y=Math.max(i,o),n.vy=0),n.grounded=n.y<=s,n.grounded&&(n.y=s,n.vy=0)}var Ba=1/90,yd=24,Va=1.35,ru=3;function ln(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}var Fa=.51,Oa=.153,Md=()=>({melee:!1,side:0,forward:0,sprint:!1,duck:!1,jump:!1,fire:!1,reload:!1,aim:!1});function el(n){let t=n.climb?Math.sin(n.climb.progress*Math.PI):0;return n.scale*(1-.24*t-(n.y>1.1&&Ki(n)===6?.16:0))}var ka=(Se.east-Se.west)*2-1,Sd=(Ft.back-Se.north)*2-1,tr=ka*Sd,nl=127,wd=94,To=tr+nl*wd,Eo={x:Se.west+.5,z:Se.north+.5,w:ka,h:Sd,start:0},Us={x:jt.front,z:-23.5,w:nl,h:wd,start:tr},Oi=Array.from({length:To},(n,t)=>{let{x:e,z:i,w:r,start:s}=t<tr?Eo:Us;return{x:e+(t-s)%r*.5,z:i+Math.floor((t-s)/r)*.5,y:s?-4.6:0}}),Td=[...va,...Ea],Zr=Oi.map((n,t)=>t<tr?n.z<Aa(n.x)&&!Qi.some(e=>Je(n.x,n.z,.31,e)):V0(n,.31)&&!Td.some(e=>Je(n.x,n.z,.31,e))),b1=Oi.map((n,t)=>t>=tr&&Mi(n)&&n.x===bt.lip+.5),y1=Oi.map((n,t)=>t>=tr&&Br.some(e=>Je(n.x,n.z,.27,e))),_1=Oi.map((n,t)=>t>=tr&&br.some(e=>Je(n.x,n.z,.27,e))),nu=new Int16Array(To*4).fill(-1);function Ao(n,t){for(let e=n*4;e<n*4+4;e++)if(nu[e]===-1){nu[e]=t;return}throw new Error("Extra navigation edge")}for(let n=0;n<To;n++)if(Zr[n]){let{start:t,w:e}=n<tr?Eo:Us;for(let i of[n-1,n-e])i<t||!Zr[i]||Math.abs(Oi[i].x-Oi[n].x)>.5||ri(Oi[n],Oi[i],.27)&&(Ao(n,i),Ao(i,n))}for(let n=bt.z-1;n<=bt.z+1;n+=.5){let t=(n-Eo.z)*2*ka+(bt.lip-Eo.x)*2,e=tr+(n-Us.z)*2*nl+(bt.lip+.5-Us.x)*2;vi(n,.31)&&Zr[t]&&Zr[e]&&(Ao(t,e),Ao(e,t))}for(let n=-17;n<=-15.5;n+=.5){let t=(n-Eo.z)*2*ka+ka-1,e=tr+(n-Us.z)*2*nl+(Jt.edge-Us.x)*2;Zr[t]&&Zr[e]&&kr(n,.31)&&(Ao(t,e),Ao(e,t))}function eu(n){let t=Xt(n),e=t?Us:Eo,i=$e(Math.round((n.x-e.x)*2),0,e.w-1),r=$e(Math.round((n.z-e.z)*2),0,e.h-1),s=e.start+i+r*e.w;if(Zr[s])return s;let o=(t?va:Qi).some(l=>Je(n.x,n.z,0,l)),a=1/0,c=-1;for(let l=Math.max(0,r-5);l<=Math.min(e.h-1,r+5);l++)for(let h=Math.max(0,i-5);h<=Math.min(e.w-1,i+5);h++){let f=e.start+l*e.w+h;if(!Zr[f])continue;let u=Oi[f],p=(n.x-u.x)**2+(n.z-u.z)**2;if(p<a){let x=p+(o||ri(n,u,0)?0:12);x<a&&(a=x,c=f)}}if(c<0)throw new Error("Position outside walkable map");return c}var iu=class{constructor(){K(this,"next",new Int16Array(To));K(this,"queue",new Int16Array(To));K(this,"cost",new Int16Array(To));K(this,"sewerOpen",!1);K(this,"hatchOpen",!1);K(this,"linked",!1);K(this,"from",-1);K(this,"lastLower",!1);K(this,"lastX",1/0);K(this,"lastZ",1/0)}update(t){if(this.lastX===t.x&&this.lastZ===t.z&&this.lastLower===Xt(t))return;this.lastLower=Xt(t),this.lastX=t.x,this.lastZ=t.z;let e=eu(t);if(this.from===e)return;this.from=e,this.next.fill(-1),this.cost.fill(-1),this.next[e]=e,this.cost[e]=0,this.queue[0]=e;let i=1;for(let r=0;r<i;r++){let s=this.queue[r];for(let o=s*4;o<s*4+4;o++){let a=nu[o];if(a===-1)break;this.next[a]!==-1||!this.sewerOpen&&y1[a]||!this.hatchOpen&&b1[a]||!this.linked&&_1[a]||(this.next[a]=s,this.cost[a]=this.cost[s]+1,this.queue[i++]=a)}}}distance(t,e){return this.update(e),this.cost[eu(t)]*.5}target(t,e){if(!this.linked&&!this.sewerOpen&&ya(t)!==ya(e)&&(e={x:-26.8,z:16,...ya(t)?{y:-4.6}:{}}),ri(t,e,.27))return e;this.update(e);let i=eu(t);for(let r=0;r<7;r++){let s=this.next[i];if(s<0||s===i||!ri(t,Oi[s],.26999))break;i=s}return Oi[i]}};function wo(n,t,e,i,r,s){let o=(s.x-s.w/2-n.x)/(e||1e-9),a=(s.x+s.w/2-n.x)/(e||1e-9),c=(s.z-s.d/2-n.z)/(r||1e-9),l=(s.z+s.d/2-n.z)/(r||1e-9),h=s.bottom!==void 0&&s.bottom<0?.15:an(s.x),f=((s.bottom===void 0?0:s.bottom+h)-t)/(i||1e-9),u=(s.h+h-t)/(i||1e-9),p=Math.max(.01,Math.min(o,a),Math.min(c,l),Math.min(f,u));return p<=Math.min(Math.max(o,a),Math.max(c,l),Math.max(f,u))?p:1/0}var _d=Xr.filter(n=>Math.abs(n.x)<6.1&&(n.label==="Car roof"||n.label==="Van roof")),vd=[...Xr.filter(n=>n.host.kind!=="stairwell"&&n.host.kind!=="hatch"),...Bc,...qc,...Ca,...Kc,...td,...Ds.filter(n=>n.host.kind!=="wall").map(n=>({...n,bottom:-4.6}))],v1=[{x:-26.3,z:11.7,y:-4.6},{x:-11.2,z:21.1,y:-4.6},{x:-25.8,z:20.6,y:-4.6},{x:-11.1,z:10.9,y:-4.6}],M1=[{x:11,z:-22.85},{x:25.75,z:-22.8},{x:11.02,z:9.72},{x:25.96,z:9.68}].map(n=>({...n,y:-4.6})),Co=class{constructor(t=!1){K(this,"freight",new $c);K(this,"task","search");K(this,"notice",0);K(this,"holdRail",0);K(this,"p",{x:-.55,z:12,y:0,yaw:0,pitch:-.046,eye:1.59,vy:0,grounded:!0,hp:100,charge:yd,cool:0,reload:0,hurt:0,inv:0,aim:0,bob:0,moving:0,kick:0,flash:0,hit:0,critical:!1,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0});K(this,"mobs",[]);K(this,"flow",new iu);K(this,"rand",ln(606));K(this,"time",0);K(this,"kills",0);K(this,"wave",1);K(this,"pending",5);K(this,"delay",2.8);K(this,"spawnIn",0);K(this,"serial",0);K(this,"stepAt",2);K(this,"endless",!1);K(this,"mode","survival");K(this,"state","running");K(this,"effects",[]);t&&(this.mode="field",this.delay=0,this.pending=0,this.wave=0)}useFreight(){return this.state!=="running"||!this.freight.use(this.p)?!1:(this.effect(this.freight.busy||this.freight.ladder?"motor":"unlock"),!0)}get capacity(){return this.task==="open"?36:yd}get objective(){return this.task==="open"?"Truck 04 open \xB7 36 charge":this.task==="carrying"?"Key found \xB7 Rear of Truck 04":"Truck 04 locked"}get atTruck(){let t=this.p;return!Xt(t)&&t.y<.7&&t.z<Kn.z&&Math.abs(t.x-Kn.x)<1.54&&Kn.z-t.z<1.94}checkKey(t){this.notice=Math.max(0,this.notice-t);let e=this.p;!e.grounded||e.climb||(this.task==="search"&&Math.abs(e.y-yr.y)<.08&&Math.hypot(e.x-yr.x,e.z-yr.z)<1.38?(this.task="carrying",this.effect("key"),this.notice=3.4):this.task==="carrying"&&this.atTruck&&(this.task="open",e.charge=this.capacity,e.reload=0,this.effect("unlock"),this.notice=3.4))}truckTest(){return this.task!=="carrying"||!this.relocate(0)?!1:(Object.assign(this.p,{x:Kn.x-1.16,z:Kn.z-4.16,yaw:Math.PI-.27,pitch:-.033}),!0)}get remaining(){return this.pending+this.mobs.filter(t=>t.hp>0).length}effect(t,e=this.p,i=0){this.effects.push({kind:t,x:e.x,y:i,z:e.z})}add(t,e,i=0){let r={x:t,z:e,y:i,vy:0,grounded:!0,climb:null,stagger:0,shoveX:0,shoveZ:0,id:++this.serial,yaw:Math.atan2(this.p.x-t,this.p.z-e),hp:90,walk:this.rand()*6.28,dead:0,bite:.7,wind:0,pain:0,pace:1.15+Math.min(1.65,this.wave*.21)+this.rand()*.57,scale:.94+this.rand()*.12};return this.mobs.push(r),r}spawn(){let t=this.p,e=Xt(t)&&(!N0(t)||this.freight.sewerOpen)?[...X0,...M1,...v1]:X0;if(this.freight.riding)return!1;let i=e.filter(f=>this.wave!==1||Xt(t)||Math.abs(t.x)>9.8||Math.abs(f.x)<10).filter(f=>Math.hypot(f.x-t.x,f.z-t.z)>(ya(t)&&!this.freight.linked?6.5:10)&&!this.mobs.some(u=>Math.hypot(u.x-f.x,u.z-f.z)<.8));if(!i.length)return!1;let r=sn(t)?ho:t.y>=Tt||t.climb?.ride?j0(t)??$0(t,_d):t,s=i.map(f=>({o:f,d:this.flow.distance(f,r)})).filter(f=>f.d>0).sort((f,u)=>f.d-u.d);if(!s.length)return!1;let o=s.filter(f=>f.d<Math.max(33,s[0].d+9)).map(f=>f.o),a=o.filter(f=>(f.x-t.x)*Math.sin(t.yaw)-(f.z-t.z)*Math.cos(t.yaw)>6),c=a.length&&(this.serial<3||this.rand()<.56)?a:o,l=c[Math.floor(this.rand()*c.length)],h=this.add(l.x,l.z,l.y);return this.effect("growl",h),!0}summon(){if(this.mode!=="field"||this.freight.riding||this.remaining>=12)return;let t=this.p;if(Mi(t)||sn(t)||t.y>=Tt||Ke(t)||t.climb?.ride){this.spawn();return}if(Xt(t)){for(let e of[9,6,4,2]){let i={x:t.x+e*Math.sin(t.yaw),z:t.z-e*Math.cos(t.yaw),y:-4.6};if(i.x>jt.front+.32&&V0(i,.32)&&!this.freight.barriers.some(r=>wo(t,t.y+1.55,i.x-t.x,0,i.z-t.z,r)<1)&&ri(t,i,.32)&&!Td.some(r=>Je(i.x,i.z,.32,r))&&!this.mobs.some(r=>Math.hypot(i.x-r.x,i.z-r.z)<.72)){this.add(i.x,i.z,Zn(i));return}}this.spawn();return}for(let e of[9,6,4,2]){let i=t.x+e*Math.sin(t.yaw),r=t.z-e*Math.cos(t.yaw);if(!Ke({x:i,z:r})&&Math.abs(i)<Se.east-.4&&r>-30.5&&r<Aa(i)-.4&&ri(t,{x:i,z:r},.37,t.y)&&!Qi.some(s=>Je(i,r,.32,s))&&!this.mobs.some(s=>Math.hypot(i-s.x,r-s.z)<.7)){this.add(i,r);return}}this.spawn()}relocate(t){if(this.mode!=="field"||!Number.isInteger(t)||!Ln[t])return!1;this.freight.ladder=void 0,this.freight.cover=0,this.freight.riding=!1,this.holdRail=0,this.notice=0;let{x:e,z:i,yaw:r}=Ln[t].arrival??Ln[t];return Object.assign(this.p,{x:e,z:i,yaw:r,y:0,vy:0,pitch:Ln[t].arrival?.pitch??-.046,grounded:!0,hurt:0,kick:0,hit:0,flash:0,moving:0,aim:0,eye:1.59,cool:0,reload:0,charge:this.capacity,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0,critical:!1}),this.mobs.length=0,this.effects.length=0,!0}practice(){return this.relocate(0)?(Object.assign(this.p,{x:-3.39,z:8.7,yaw:-Math.PI/2,pitch:-.267}),this.add(-8.5,8.7),!0):!1}nextWave(){this.state="running",this.wave++,this.pending=Math.min(30,2+this.wave*3),this.delay=5,this.spawnIn=0,this.p.hp=100,this.p.charge=this.capacity,this.p.reload=0,this.effect("clear")}shoot(){let t=this.p;t.charge--,t.cool=.148,t.kick=1,t.flash=.075,this.effect("shot");let e=Math.sin(t.yaw)*Math.cos(t.pitch),i=-Math.cos(t.yaw)*Math.cos(t.pitch),r=Math.sin(t.pitch),s=t.y+t.eye+an(t.x,t.y),o=60,a,c=!1;for(let h of this.freight.barriers)o=Math.min(o,wo(t,s,e,r,i,h));for(let h of vd)o=Math.min(o,wo(t,s,e,r,i,h));for(let h of this.mobs)if(h.hp>0){let f=el(h);for(let[u,p,x]of[[1.59,.224,.245],[1.09,.345,.49],[.47,.27,.5]]){let b=p*h.scale/(x*f),m=h.x-t.x,d=(u*f+h.y+an(h.x,h.y)-s)*b,g=h.z-t.z,w=e*e+r*r*b*b+i*i,S=m*e+d*r*b+g*i,T=S*S-w*(m*m+d*d+g*g-(p*h.scale)**2);if(T<0)continue;let _=(S-Math.sqrt(T))/w;_>0&&_<o&&(o=_,a=h,c=u>1.4)}}let l={x:t.x+e*o,z:t.z+i*o};a?(a.hp-=c?100:34,a.pain=.15,t.hit=.16,t.critical=c,a.hp<=0?(this.kills++,this.effect("kill",l,s+r*o)):this.effect("hit",l,s+r*o)):this.effect("impact",l,s+r*o)}climbTarget(){let t=this.p;if(!t.grounded||t.climb||t.swing>0)return null;let e=K0(t,t.yaw);return e||(t.pitch>.79?null:za(t,Math.sin(t.yaw),-Math.cos(t.yaw),.32,this.standing()?.label==="Hood"?1.15:.83))}standing(){let t=this.p;return t.grounded&&t.y>Zn(t)+.01?Ua(t,.32,t.y):void 0}beginClimb(t){let e=this.p,i=t.surface.h-e.y;e.grab=0,Qc(e,t,t.ride?.up?1.34:t.ride?1.14:.21+.166*i),this.effect("climb")}traverse(t,e){let i=this.p,r=!t.duck,o=(t.duck?2.2:t.aim?2.6:t.sprint&&!t.fire&&!i.swing?6.55:4.1)*e/Math.max(1,Math.hypot(t.side,t.forward)),a=Math.cos(i.yaw),c=Math.sin(i.yaw),l=(t.side*a+t.forward*c)*o,h=(t.side*c-t.forward*a)*o;this.holdRail&&(t.forward<.2||-a*this.holdRail<.56||Math.abs(t.side)>.35?this.holdRail=0:(l=0,h=0));let f=Math.hypot(l,h)>.002;if(!i.climb&&!i.swing&&i.grounded&&r&&!this.holdRail&&t.forward>.38){let u=K0(i,i.yaw);u?.ride&&Math.abs(i.x-u.ride.ladder.x)<.42&&(i.z-u.ride.ladder.tower.z)*u.ride.ladder.dir>.79&&this.beginClimb(u)}if(t.jump&&!Mi(i)&&i.grounded&&r&&!i.climb){let u=t.forward>=-.1?this.climbTarget():null;u&&(u.ride||!f||u.surface.h-i.y>1.02||["car","truck"].includes(u.surface.host.kind))?this.beginClimb(u):(i.vy=6.2,i.grounded=!1,i.grab=.54,i.altitude=i.y)}if(!i.climb&&f&&r&&!i.swing){if(i.grab>0&&t.forward>.15){let u=za(i,l,h,.32,i.altitude>=2.25?.64:.27);u&&u.surface.h-i.altitude>1.02&&u.surface.h-i.altitude<=(u.surface.host.kind==="awning"?2.56:1.68)&&this.beginClimb(u)}else if(i.grounded&&i.y>Zn(i)+.5){let u=this.standing();if(u?.host.kind==="car"||u?.host.kind==="truck"){let p=za(i,l,h,.32,.06,.7);p&&p.surface.host===u.host&&this.beginClimb(p)}}}if(i.grab=Math.max(0,i.grab-e),i.climb){let u=i.climb,p=Math.floor(u.progress*6);tu(i,e)?(this.holdRail=u.ride&&t.forward>.2?u.ride.ladder.dir:0,i.land=.72,this.effect("land")):u.ride&&Math.floor(u.progress*6)!==p&&this.effect("rung"),i.moving*=Math.exp(-14*e)}else{let u=i.vy,p=i.x,x=i.z;tl(i,e,.32),i.grounded&&(i.grab=0,u<-3.1&&(i.land=Math.min(1,-u*.12),this.effect("land"))),Na(i,l,h,.32,this.freight,!0);let b=Math.hypot(i.x-p,i.z-x);i.bob+=b*3.5,i.moving+=((i.grounded?Math.min(1,b/e*.22):0)-i.moving)*e*13,i.grounded&&i.bob>this.stepAt&&(this.stepAt=i.bob+Math.PI,this.effect("step"))}i.eye=bd(i,i.eye+((t.duck?1.04:1.59)-i.eye)*e*14)}strike(){let t=this.p,e=Math.sin(t.yaw),i=Math.cos(t.yaw),r=1/0,s;for(let c of this.mobs){if(c.hp<=0)continue;let l=c.x-t.x,h=c.z-t.z,f=Math.hypot(l,h),u=c.y+an(c.x,c.y)-t.y-an(t.x,t.y),p=(e*l-i*h)/Math.max(.001,f);if(f>1.83||p<.59||Math.abs(u)>1.65||Math.hypot(f,u*.72)>1.94)continue;let x=u+1.32*el(c)-t.eye;if(Math.abs(Math.atan2(x,f)-t.pitch)>1.16)continue;let b=f+(.98-p)*.86;if(b>=r)continue;let m=t.y+an(t.x,t.y)+t.eye;this.freight.barriers.some(d=>wo(t,m,l,x,h,d)<.98)||vd.some(d=>wo(t,m,l,x,h,d)<.98)||(s=c,r=b)}if(!s)return;let o=s;o.hp-=50,o.wind=0,o.bite=Math.max(.67,o.bite),o.pain=.15,o.stagger=.35;let a=Math.max(.01,Math.hypot(o.x-t.x,o.z-t.z));o.shoveX=(o.x-t.x)/a*3.95,o.shoveZ=(o.z-t.z)/a*3.95,t.hit=.175,t.impact=.13,t.critical=!1,o.hp<=0&&this.kills++,this.effect(o.hp<=0?"finish":"strike",o,o.y+an(o.x,o.y)+1.34)}actions(t,e){let i=this.p;if(t.melee?i.punchQueue=.135:i.punchQueue=Math.max(0,i.punchQueue-e),!i.climb){if(!i.swing&&i.punchQueue>0&&(i.swing=Fa,i.punchQueue=0,this.effect("swing")),i.swing>0){let r=i.swing;i.swing=Math.max(0,i.swing-e),r>Fa-Oa&&i.swing<=Fa-Oa&&this.strike();return}i.reload>0?(i.reload=Math.max(0,i.reload-e),i.reload||(i.charge=this.capacity,this.effect("ready"))):t.reload&&i.charge<this.capacity||!i.charge&&!i.cool?(i.reload=Va,this.effect("reload")):t.fire&&!i.cool&&this.shoot()}}tick(t,e=Ba){if(this.state!=="running")return;this.time+=e;let i=this.p;for(let o of["cool","hurt","inv","hit","flash","impact"])i[o]=Math.max(0,i[o]-e);i.kick*=Math.exp(-e*19),i.land*=Math.exp(-15*e);let r=this.freight.ladder;r&&r.time>.5&&r.time<2.15&&Math.floor(r.time*4)!==Math.floor((r.time+e)*4)&&this.effect("rung"),this.freight.step(e,i)&&this.effect("key"),(this.freight.sewerOpen!==this.flow.sewerOpen||this.freight.linked!==this.flow.linked||this.freight.hatchOpen!==this.flow.hatchOpen)&&(this.flow.sewerOpen=this.freight.sewerOpen,this.flow.hatchOpen=this.freight.hatchOpen,this.flow.linked=this.freight.linked,this.flow.from=-1,this.flow.lastX=1/0),this.freight.riding||this.traverse(t,e),this.checkKey(e),this.freight.ladder||this.actions(t,e),i.aim+=((t.aim&&!i.reload&&!i.swing&&!i.climb?1:0)-i.aim)*e*15,this.delay>0?(this.delay=Math.max(0,this.delay-e),this.delay||this.effect("wave")):this.pending&&(this.spawnIn-=e)<=0&&this.mobs.length<14&&this.spawn()&&(this.pending--,this.spawnIn=Math.max(.42,1.35-this.wave*.13));let s=i.climb?.surface??(i.y>Zn(i)+.15?Ua(i,.32,i.y):void 0);for(let o of this.mobs){if(o.hp<=0){if(o.climb){let S=o.climb;o.y<S.surface.h&&(o.x=S.from.x,o.z=S.from.z),o.climb=null}o.grounded||tl(o,e,.27),o.stagger=0,o.pain=0,o.dead+=e;continue}if(o.pain=Math.max(0,o.pain-e),o.stagger=Math.max(0,o.stagger-e),o.climb){!o.stagger&&tu(o,e)&&(o.bite=.34);continue}if((o.y!==0||Xt(o))&&tl(o,e,.27),o.stagger>0){Na(o,o.shoveX*e,o.shoveZ*e,.27,this.freight);let S=Math.exp(-9*e);o.shoveX*=S,o.shoveZ*=S;continue}let a=Math.hypot(o.x-i.x,o.z-i.z),c=Math.max(i.y,o.y),l=!this.freight.riding&&Math.abs(o.y-i.y)<1.09&&(this.freight.sewerOpen||!Xt(o)||!Br.some(S=>wo(o,o.y+1,i.x-o.x,0,i.z-o.z,S)<1)),h=sn(o),f=sn(i)&&!h,u=h||f&&!Xt(o)&&o.y<1.2&&Math.abs(o.x-ho.x)<.58&&o.z<-12&&o.z>=-13.9,p=u?Xf(o,i):f&&o.y<Tt&&!Ke(o)?ho:Ke(i)||Ke(o)||i.y>=Tt||o.y>=Tt||i.climb?.ride?md(o,i,_d):null;if(p?.board&&o.grounded&&!o.wind&&Math.hypot(o.x-p.x,o.z-p.z)<.54&&Math.abs(o.y-p.fromY)<.08){let S=p.board;o.yaw=S.ride?S.ride.ladder.dir>0?0:Math.PI:Math.atan2(S.x-o.x,S.z-o.z),Qc(o,S,S.ride?1.95:S.leap?1.09:1.38),this.effect("scramble",o);continue}let x=!p&&s&&o.y>Zn(o)&&Ua(o,.27,o.y)?.host===s.host;if(!p&&s&&!o.wind&&o.grounded&&(x||s.h>o.y+.03)&&Xt(o)===Xt(i)&&Je(o.x,o.z,.95,s.host)){let S=za(o,i.x-o.x,i.z-o.z,.27,.65,2.68);if(S&&S.surface.host===s.host){o.yaw=Math.atan2(i.x-o.x,i.z-o.z),Qc(o,S,.58+.34*(S.surface.h-o.y)),this.effect("scramble",o);continue}}let b=p?u||Ke(o)||o.y>=Tt||o.y>0&&ri(o,p,.26999,o.y)?p:this.flow.target(o,p):x||o.y>Zn(o)&&ri(o,i,.26999,o.y)?i:this.flow.target(o,i),m=Math.atan2(b.x-o.x,b.z-o.z);if(o.yaw+=Math.atan2(Math.sin(m-o.yaw),Math.cos(m-o.yaw))*e*11,o.bite-=e,o.wind>0){if(o.wind=Math.max(0,o.wind-e),o.wind===0&&a<1.6&&i.inv===0&&l&&ri(o,i,0,c)&&this.mode==="survival"&&(i.hp=Math.max(0,i.hp-20),i.hurt=.52,i.inv=.64,this.effect("hurt",o),!i.hp)){this.state="lost";return}}else a<1.28&&o.bite<=0&&l&&ri(o,i,0,c)&&(o.bite=1.45,o.wind=.34,this.effect("growl",o));let d=(o.pain>0?.18:o.wind?.35:1)*o.pace,g=0,w=0;(a>1.06||b!==i)&&(g=d*Math.sin(m),w=d*Math.cos(m),o.walk+=d*e*4.3);for(let S of this.mobs)if(S.hp>0&&S!==o&&Math.abs(S.y-o.y)<.8&&!p?.board){let T=o.x-S.x,_=o.z-S.z,v=Math.hypot(T,_);v<.75&&v>0&&(g+=T/v*(.75-v)*4,w+=_/v*(.75-v)*4)}if(Na(o,g*e,w*e,.27,this.freight),a<.73&&l&&ri(o,i,0,c)){let S=Math.atan2(i.x-o.x,i.z-o.z);Na(o,-Math.sin(S)*(.73-a),-Math.cos(S)*(.73-a),.27,this.freight)}}this.mobs=this.mobs.filter(o=>o.dead<2.4),!this.remaining&&this.mode==="survival"&&(this.wave===ru&&!this.endless?(this.state="won",this.effect("clear")):this.nextWave())}};var S1=[[-3,4],[-14.22,2],[-14.27,-12],[-23,-3.2],[-14.25,16],[14.25,-3],[19.47,-17],[22.74,8],[14.25,11]],Ed=["B1 utilities, sewer, Rialto storage and P2 garage","Mercer Street, Service Alley and Utility Yard","Concessions, dispatch, pharmacy stockroom and awnings","Auditorium doors and fire escape stacks"];function il(n){if(Xt(n))return 0;let t=n.y??0,e=sn({...n,y:t});return e===7||e===6&&t>=(4.06+7.5)/2?3:e>=5||e===3||e===4?2:e?1:Ke(n)?t>=Tt/2?2:1:t>=Tt+Zc/2?3:t>=Tt-.01?2:1}function Ad(n,t,e,i,r="search",s=!1,o=!1,a=il(t)){let c=n.getContext("2d"),l=Se.east-Se.west,h=Ft.back-Se.north,f=Se.south-Se.north,u=Math.max(l+4,2*(1-jt.back));n.width=u*20,n.height=(h+4)*20,c.setTransform(20,0,0,20,n.width/2,(-Se.north+2)*20);function p(M,y,E,A,P,D){c.fillStyle=P,c.fillRect(M-E/2,y-A/2,E,A),D&&(c.lineWidth=.09,c.strokeStyle=D,c.strokeRect(M-E/2,y-A/2,E,A))}function x(M,y,E,A){c.beginPath(),c.arc(M,y,E,0,2*Math.PI),c.fillStyle=A,c.fill()}let b=il(t),m=a===0,d=b===a,g=a>=2;function w(M,y,E){p(M.x,M.z,M.w,M.d,y,E)}function S(M,y,E,A=1.85,P="#e5efe7"){c.font="bold "+A+"px sans-serif",c.fillStyle=P,c.textAlign="center",c.textBaseline="middle",c.fillText(M,y,E)}function T(M){let y=uo[M],E=(y.x1+y.x2)/2,A=(y.start+y.end)/2;p(E,A,y.x2-y.x1,Math.abs(y.start-y.end),"#836141","#f2c88c");for(let P=1;P<6;P++)p(E,y.start+(y.end-y.start)*P/6,y.x2-y.x1,.1,"#ffce85")}let _=[];if(m){let G=function(U){c.beginPath(),c.moveTo(D,F-B),c.arc(P,E.z,zi,-Math.PI/2,0),c.arc(P,A.z,zi,0,Math.PI/2),c.lineTo(ke.east,N+B),U?c.lineTo(ke.east,A.z):c.moveTo(ke.east,A.z),c.lineTo(P,A.z),c.lineTo(P,E.z),c.lineTo(D,E.z)};var v=G;let M=Math.min(n.width/74,n.height/54),y=2;c.setTransform(M,0,0,M,n.width/2-y*M,n.height/2),p((Yn.west+Yn.east)/2,(Yn.north+Yn.south)/2,Yn.east-Yn.west,Yn.south-Yn.north,"#624332","#deac67"),p((bt.lip+bt.bottom)/2,bt.z,bt.bottom-bt.lip,bt.half*2,"#9a8156");for(let U=0;U<9;U++)p(bt.lip+.29+U*.675,bt.z,.12,2.24,"#f1d2a1");for(let U of wa)p(U.x,U.z,U.w,U.d,"#e3c397");for(let U of As)p(U.x,U.z,U.w,U.d,"#31625c");for(let U of Ta)p(U.x,U.z,U.w,U.d,"#94c1b5");for(let U of go)p(U.x,U.z,U.w,U.d,U.x<-10?"#564735":"#385057");for(let U of Sa)p(U.x,U.z,U.w,U.d,"#c6cfc8");p((jt.back+jt.front)/2,jt.z,jt.front-jt.back,jt.half*2,"#97723e","#ffce7e"),p((ke.east+ke.west)/2,Jt.end,ke.east-ke.west,ke.south-ke.north,"#2c3e46");for(let{x:U,z:et}of po)p(U,et,5.1,2.66,et<Jt.end?"#234f61":"#624132","#b6bab0");let[E,A]=mo,{inside:P,edge:D,top:F,half:B,end:N}=Jt;G(!0),c.fillStyle="#556769",c.fill(),G(!1),c.strokeStyle="#c6cfc8",c.lineWidth=.2,c.stroke();for(let U of Ma)p(U.x,U.z,U.w,U.d,"#c6cfc8");for(let U of va)p(U.x,U.z,U.w,U.d,U.kind==="crate"?"#926b40":U.kind==="car"?"#18272c":"#d4aa49","#c3b08d");c.font="bold 2.45px sans-serif",c.textBaseline="middle",c.textAlign="center",c.fillStyle="#aaddeb",c.fillText("P2",18.5,-26),c.fillText("\u2191 P1",30.5,-20),c.fillText("\u2191 N",-29,-21),c.fillStyle="#ffce87",c.fillText("B1",-31,21),c.font="bold 1.86px sans-serif",c.fillText("PUMPS",-28,2),c.fillText("\u2191 ST",-9.6,-1.3),p(Be.x,Be.z,1.32,1.32,"#84ffe1"),c.font="bold 2.45px sans-serif",c.fillText("RIALTO",-15,-22);for(let U of xr)p(U.x,U.z,2.26,.59,o?"#83ffcf":"#ff623c");c.fillStyle="#ffce87",c.fillText("LIFT",-29.4,12),c.fillStyle=s?"#8bf4d3":"#ff9070";for(let U of br)p(U.x,U.z,.68,3,s?"#8bf4d3":"#ff684a");c.font="bold 2.04px sans-serif",c.fillText(s?"TUNNEL OPEN":"LOCKED",2.8,-10.7),n.onclick=i?U=>{let et=n.getBoundingClientRect(),lt=y+((U.clientX-et.x)/et.width-.5)*n.width/M,dt=((U.clientY-et.y)/et.height-.5)*n.height/M;Math.hypot(lt-29.3,dt+18)<2.4&&i(6)}:null}else if(g){p(0,-4.5,12.8,53,"#162229");for(let A=-29;A<22;A+=4)p(0,A,.12,1.85,"#435259");for(let A of[-1,1])p(A*14.25,-4.5,8.5,53,"#202a30","#35464e");S("\u2191 N",-24,-27,2.25);let M="#85d4ee",y="#f6c183",E="#365861";if(a===2){for(let A of Ps)w(A,"#2a655f","#7ce0c1");w(Pa[0],E,M);for(let A of Ia)w(A,E,M);for(let A of[-1,1])p(A*10.22,A>0?11:2,.67,2.56,"#8ef4d0");w(Fr[1],"#764144",y),w(Fr[0],"#7d5e41",y),T(1),T(2),T(3),p(-11.475,-8.015,1.85,5.67,"#e3b886");for(let A=0;A<9;A++)p(X.start+(A+.5)*(X.end-X.start)/9,on,.34,X.south-X.north,y);for(let A of $i)A.index===1&&w(A.hole,y);S("RIALTO",-23,-11,1.87,y),S("Snacks",-23,-8.45,1.65),S("Dispatch",-23,2),S("Stock",23,9),S("Stairs",23,15.5,1.7,y),S("AWNINGS",0,-23,1.9,"#84e6c7"),S("\u2190        \u2192",0,-20,2.4,"#84e6c7"),S("Ladders",0,20,1.8,y),p(-4.84,20,1.23,1.23,y),r==="search"&&x(yr.x,yr.z,.77,"#ffe297")}else{for(let A of Fr.slice(2))w(A,"#764144",y);T(3),p(-13.31,-11.74,4.39,.47,"#ff704a"),S("RIALTO",-23,-11,1.9,y),S("Locked",-23,-8.4,1.64);for(let A of Is){w(A.floors[0],E,M);for(let P of $i)P.tower===A&&P.index<=2&&w(P.hole,y);S(A.name,A.side*20.45,A.z-1,1.92),S(A.count+" decks",A.side*20.45,A.z+1.54,1.71,M)}S("FIRE",0,-10,2.09,M),S("ESCAPES",0,-7.27,1.95,M),S("Side",0,9,1.75,y),S("ladders",0,11.42,1.75,y)}n.onclick=null}else{p(0,-4.5,l,f,"#34444a","#9eaeac"),p((jt.back+jt.front)/2,jt.z,jt.front-jt.back,2*jt.half,"#835d35","#ffd386"),p(0,-4.5,12.8,f,"#253136");for(let y=-29;y<22;y+=4)p(0,y,.126,1.93,"#869596");for(let y=-25;y<=25;y+=5)p(y,-4.5,.043,f,"#a0bec123");for(let y=-30;y<=20;y+=5)p(0,y,l,.043,"#a0bec123");for(let y of Vr){let{side:E,z:A,size:P}=y,D=Ki({x:E*14.25,z:A});p(E*14.25,A,8.5,["hotel","garage","diner"].includes(y.id)?13.83:P,Ln[D].color+(D===e?"71":"2c"));for(let F of y.id==="garage"?[10]:[10,18.5])p(F*E,A,.32,P,Ln[D].color)}p(Ft.x,17.5,8.5,17,"#364349");for(let[y,E]of[[9.05,Ft.parts],[Ft.bay,Ft.back]])p(Ft.x,(y+E)/2,8.5,E-y,Ln[4].color+(e===4?"66":"2b"));p(Ft.x,Ft.carZ,2.15,4.6,"#925f3e","#efac65"),p(Ft.x,Ft.carZ,1.88,2.25,"#2a3c47");let M=Ln[8].color;for(let[y,E]of[[X.storeNorth,X.storeSouth],[X.north,X.south]])p(14.25,(y+E)/2,8.5,E-y,M+(e===8?"66":"2c")),p(10,(y+E)/2,.32,E-y,M);for(let y=0;y<8;y++)p(X.start+y*(X.end-X.start)/8,on,.2,2.82,"#adcbbe");for(let y of Cs)p(y.x,y.z,y.w,y.d,"#121c21","#627075");for(let y of[-1,1])p((bt.lip+bt.wall)/2,bt.z+y*bt.half/2,bt.wall-bt.lip,bt.half,"#59686b","#ffca71");p(Be.x,Be.z,1.28,1.28,"#192827",o?"#83ffcf":"#fed693"),w(Fr[0],"#884745"),T(0),T(1),T(2);for(let y of[...qr,...Hr])p(y.x,y.z,y.w,y.d,"#152125","#8a9390");for(let[y,E]of Yr)x(y,E,.247,"#a6a28f");if(p(Kn.x,1.2,2.38,5.47,r==="open"?"#3a9b84":"#ba8a37","#fff0cb"),c.fillStyle="#141d23",c.font="bold 1.49px sans-serif",c.textAlign="center",c.fillText("04",Kn.x,1.61),c.fillStyle="#b6bfbe",c.textAlign="center",c.textBaseline="middle",c.font="bold 1.5px sans-serif",c.fillText("N",-23.25,-23.17),c.beginPath(),c.moveTo(-23.25,-29.32),c.lineTo(-22.23,-25.01),c.lineTo(-23.25,-25.67),c.lineTo(-24.27,-25.01),c.closePath(),c.fill(),c.font="bold 1.97px sans-serif",p(-27.12,16,.75,3.2,"#ffd386"),p(27.12,Jt.top,.64,2.75,"#ffd386"),_=S1.map(([y,E],A)=>{let P=Ln[A].color;return d&&Math.hypot(y-t.x,E-t.z)<3.09&&(A===0||A===3||A===7?E+=t.z>E?-4:4:y+=t.x>=y?-2.64:2.64),A===e&&x(y,E,2.02,"#fff9e3"),x(y,E,1.82,"#0a1015"),x(y,E,1.58,P),c.fillStyle="#11171a",c.fillText(String(A+1),y,E+.073),{x:y,z:E}}),r==="carrying"){let y=Kn.x,E=Kn.z-1.55;x(y,E,1.47,"#141a1c"),c.lineWidth=.18,c.strokeStyle="#ffcf60",c.beginPath(),c.arc(y-.49,E-.45,.47,0,Math.PI*2),c.moveTo(y-.16,E-.12),c.lineTo(y+.71,E+.75),c.lineTo(y+.98,E+.49),c.stroke()}}d&&(c.save(),c.translate(t.x,t.z),c.rotate(t.yaw),m&&c.scale(.93,.93),c.beginPath(),c.moveTo(0,0),c.arc(0,0,6,-2.16,-.98),c.closePath(),c.fillStyle="#ff6a2942",c.fill(),c.beginPath(),c.moveTo(0,-1.79),c.lineTo(1.21,1.25),c.lineTo(0,.73),c.lineTo(-1.21,1.25),c.closePath(),c.lineWidth=.29,c.strokeStyle="#fff5dc",c.stroke(),c.fillStyle="#ff5d21",c.fill(),c.restore()),!m&&!g&&(n.onclick=i?M=>{let y=n.getBoundingClientRect(),E=((M.clientX-y.left)/y.width-.5)*u,A=(M.clientY-y.top)/y.height*(h+4)+Se.north-2,P=_.findIndex(D=>Math.hypot(D.x-E,D.z-A)<2.51);P!==-1&&i(P)}:null)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kd=0,Uu=1,Jd=2;var Nu=1,$d=2,ir=3,Er=0,Pn=1,rr=2,Rr=0,Ar=1,Zs=2,zu=3,Fu=4,jd=5,rs=100,Qd=101,tp=102,ep=103,np=104,ip=200,rp=201,sp=202,op=203,Tl=204,El=205,ap=206,cp=207,lp=208,hp=209,up=210,fp=211,dp=212,pp=213,mp=214,th=0,eh=1,nh=2,Bs=3,ih=4,rh=5,sh=6,oh=7,Ou=0,gp=1,xp=2,Pr=0,bp=1,yp=2,_p=3,vp=4,Mp=5,Sp=6,wp=7;var ku=300,Ks=301,Js=302,ah=303,ch=304,mc=306,Ho=1e3,ns=1001,Al=1002,Jn=1003,Tp=1004;var gc=1005;var ci=1006,lh=1007;var sr=1008;var or=1009,Bu=1010,Vu=1011,Ko=1012,hh=1013,fs=1014,ar=1015,Jo=1016,uh=1017,fh=1018,$o=1020,Hu=35902,Gu=35899,Wu=1021,Xu=1022,Ei=1023,Go=1026,jo=1027,qu=1028,dh=1029,Yu=1030,ph=1031;var mh=1033,xc=33776,bc=33777,yc=33778,_c=33779,gh=35840,xh=35841,bh=35842,yh=35843,_h=36196,vh=37492,Mh=37496,Sh=37808,wh=37809,Th=37810,Eh=37811,Ah=37812,Ch=37813,Rh=37814,Ph=37815,Ih=37816,Lh=37817,Dh=37818,Uh=37819,Nh=37820,zh=37821,Fh=36492,Oh=36494,kh=36495,Bh=36283,Vh=36284,Hh=36285,Gh=36286;var Ka=2300,Cl=2301,wl=2302,Ru=2400,Pu=2401,Iu=2402;var Ep=3200,Ap=3201;var Cp=0,Rp=1,Ir="",ai="srgb",Vs="srgb-linear",Ja="linear",be="srgb";var ks=7680;var Lu=519,Pp=512,Ip=513,Lp=514,Zu=515,Dp=516,Up=517,Np=518,zp=519,Rl=35044,Ku=35048;var Ju="300 es",Hi=2e3,$a=2001;var Cr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var su=Math.PI/180,Pl=180/Math.PI;function is(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function w1(n,t){return(n%t+t)%t}function ou(n,t,e){return(1-e)*n+e*t}function nr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function we(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ae=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],f=i[r+3],u=s[o+0],p=s[o+1],x=s[o+2],b=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=x,t[e+3]=b;return}if(f!==b||c!==u||l!==p||h!==x){let m=1-a,d=c*u+l*p+h*x+f*b,g=d>=0?1:-1,w=1-d*d;if(w>Number.EPSILON){let T=Math.sqrt(w),_=Math.atan2(T,d*g);m=Math.sin(m*_)/T,a=Math.sin(a*_)/T}let S=a*g;if(c=c*m+u*S,l=l*m+p*S,h=h*m+x*S,f=f*m+b*S,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=T,l*=T,h*=T,f*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],f=s[o],u=s[o+1],p=s[o+2],x=s[o+3];return t[e]=a*x+h*f+c*p-l*u,t[e+1]=c*x+h*u+l*f-a*p,t[e+2]=l*x+h*p+a*u-c*f,t[e+3]=h*x-a*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),f=a(s/2),u=c(i/2),p=c(r/2),x=c(s/2);switch(o){case"XYZ":this._x=u*h*f+l*p*x,this._y=l*p*f-u*h*x,this._z=l*h*x+u*p*f,this._w=l*h*f-u*p*x;break;case"YXZ":this._x=u*h*f+l*p*x,this._y=l*p*f-u*h*x,this._z=l*h*x-u*p*f,this._w=l*h*f+u*p*x;break;case"ZXY":this._x=u*h*f-l*p*x,this._y=l*p*f+u*h*x,this._z=l*h*x+u*p*f,this._w=l*h*f-u*p*x;break;case"ZYX":this._x=u*h*f-l*p*x,this._y=l*p*f+u*h*x,this._z=l*h*x-u*p*f,this._w=l*h*f+u*p*x;break;case"YZX":this._x=u*h*f+l*p*x,this._y=l*p*f+u*h*x,this._z=l*h*x-u*p*f,this._w=l*h*f-u*p*x;break;case"XZY":this._x=u*h*f-l*p*x,this._y=l*p*f-u*h*x,this._z=l*h*x+u*p*f,this._w=l*h*f+u*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return au.copy(this).projectOnVector(t),this.sub(au)}reflect(t){return this.sub(au.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new O,Cd=new Gi,Zt=class n{constructor(t,e,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],p=i[5],x=i[8],b=r[0],m=r[3],d=r[6],g=r[1],w=r[4],S=r[7],T=r[2],_=r[5],v=r[8];return s[0]=o*b+a*g+c*T,s[3]=o*m+a*w+c*_,s[6]=o*d+a*S+c*v,s[1]=l*b+h*g+f*T,s[4]=l*m+h*w+f*_,s[7]=l*d+h*S+f*v,s[2]=u*b+p*g+x*T,s[5]=u*m+p*w+x*_,s[8]=u*d+p*S+x*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*s,p=l*s-o*c,x=e*f+i*u+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return t[0]=f*b,t[1]=(r*l-h*i)*b,t[2]=(a*i-r*o)*b,t[3]=u*b,t[4]=(h*e-r*c)*b,t[5]=(r*s-a*e)*b,t[6]=p*b,t[7]=(i*c-l*e)*b,t[8]=(o*e-i*s)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cu.makeScale(t,e)),this}rotate(t){return this.premultiply(cu.makeRotation(-t)),this}translate(t,e){return this.premultiply(cu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cu=new Zt;function $u(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fp(){let n=ja("canvas");return n.style.display="block",n}var Rd={};function Wo(n){n in Rd||(Rd[n]=!0,console.warn(n))}function Op(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Pd=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T1(){let n={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===be&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(r.r=Vo(r.r),r.g=Vo(r.g),r.b=Vo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ir?Ja:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Wo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Wo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vs]:{primaries:t,whitePoint:i,transfer:Ja,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:i,transfer:be,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),n}var he=T1();function Tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ro,Il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ro===void 0&&(Ro=ja("canvas")),Ro.width=t.width,Ro.height=t.height;let r=Ro.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Ro}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ja("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Tr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Tr(e[i]/255)*255):e[i]=Tr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},E1=0,Xo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(lu(r[o].image)):s.push(lu(r[o]))}else s=lu(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function lu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var A1=0,hu=new O,Vn=class n extends Cr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ns,r=ns,s=ci,o=sr,a=Ei,c=or,l=n.DEFAULT_ANISOTROPY,h=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=is(),this.name="",this.source=new Xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ho:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ho:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=ku;Vn.DEFAULT_ANISOTROPY=1;var Ye=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],x=c[9],b=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,S=(p+1)/2,T=(d+1)/2,_=(h+u)/4,v=(f+b)/4,M=(x+m)/4;return w>S&&w>T?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=_/i,s=v/i):S>T?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=_/r,s=M/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=v/s,r=M/s),this.set(i,r,s,e),this}let g=Math.sqrt((m-x)*(m-x)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(f-b)/g,this.z=(u-h)/g,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends Cr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new Vn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Xo(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Ll{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Qa=class extends Vn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends Vn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ki):ki.fromBufferAttribute(s,o),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rl.copy(i.boundingBox)),rl.applyMatrix4(t.matrixWorld),this.union(rl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wa),sl.subVectors(this.max,Wa),Po.subVectors(t.a,Wa),Io.subVectors(t.b,Wa),Lo.subVectors(t.c,Wa),Kr.subVectors(Io,Po),Jr.subVectors(Lo,Io),Ns.subVectors(Po,Lo);let e=[0,-Kr.z,Kr.y,0,-Jr.z,Jr.y,0,-Ns.z,Ns.y,Kr.z,0,-Kr.x,Jr.z,0,-Jr.x,Ns.z,0,-Ns.x,-Kr.y,Kr.x,0,-Jr.y,Jr.x,0,-Ns.y,Ns.x,0];return!uu(e,Po,Io,Lo,sl)||(e=[1,0,0,0,1,0,0,0,1],!uu(e,Po,Io,Lo,sl))?!1:(ol.crossVectors(Kr,Jr),e=[ol.x,ol.y,ol.z],uu(e,Po,Io,Lo,sl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_r),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_r=[new O,new O,new O,new O,new O,new O,new O,new O],ki=new O,rl=new ss,Po=new O,Io=new O,Lo=new O,Kr=new O,Jr=new O,Ns=new O,Wa=new O,sl=new O,ol=new O,zs=new O;function uu(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){zs.fromArray(n,s);let a=r.x*Math.abs(zs.x)+r.y*Math.abs(zs.y)+r.z*Math.abs(zs.z),c=t.dot(zs),l=e.dot(zs),h=i.dot(zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var C1=new ss,Xa=new O,fu=new O,Hs=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):C1.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xa.subVectors(t,this.center);let e=Xa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Xa,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xa.copy(t.center).add(fu)),this.expandByPoint(Xa.copy(t.center).sub(fu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vr=new O,du=new O,al=new O,$r=new O,pu=new O,cl=new O,mu=new O,tc=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vr.copy(this.origin).addScaledVector(this.direction,e),vr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){du.copy(t).add(e).multiplyScalar(.5),al.copy(e).sub(t).normalize(),$r.copy(this.origin).sub(du);let s=t.distanceTo(e)*.5,o=-this.direction.dot(al),a=$r.dot(this.direction),c=-$r.dot(al),l=$r.lengthSq(),h=Math.abs(1-o*o),f,u,p,x;if(h>0)if(f=o*c-a,u=o*a-c,x=s*h,f>=0)if(u>=-x)if(u<=x){let b=1/h;f*=b,u*=b,p=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-x?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l):u<=x?(f=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(du).addScaledVector(al,u),p}intersectSphere(t,e){vr.subVectors(t.center,this.origin);let i=vr.dot(this.direction),r=vr.dot(vr)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,r=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,r=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,vr)!==null}intersectTriangle(t,e,i,r,s){pu.subVectors(e,t),cl.subVectors(i,t),mu.crossVectors(pu,cl);let o=this.direction.dot(mu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$r.subVectors(this.origin,t);let c=a*this.direction.dot(cl.crossVectors($r,cl));if(c<0)return null;let l=a*this.direction.dot(pu.cross($r));if(l<0||c+l>o)return null;let h=-a*$r.dot(mu);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(t,e,i,r,s,o,a,c,l,h,f,u,p,x,b,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,h,f,u,p,x,b,m)}set(t,e,i,r,s,o,a,c,l,h,f,u,p,x,b,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=x,d[11]=b,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Do.setFromMatrixColumn(t,0).length(),s=1/Do.setFromMatrixColumn(t,1).length(),o=1/Do.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=o*h,p=o*f,x=a*h,b=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+x*l,e[5]=u-b*l,e[9]=-a*c,e[2]=b-u*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,p=c*f,x=l*h,b=l*f;e[0]=u+b*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=b+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,p=c*f,x=l*h,b=l*f;e[0]=u-b*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=b-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,p=o*f,x=a*h,b=a*f;e[0]=c*h,e[4]=x*l-p,e[8]=u*l+b,e[1]=c*f,e[5]=b*l+u,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,p=o*l,x=a*c,b=a*l;e[0]=c*h,e[4]=b-u*f,e[8]=x*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*f+x,e[10]=u-b*f}else if(t.order==="XZY"){let u=o*c,p=o*l,x=a*c,b=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+b,e[5]=o*h,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R1,t,P1)}lookAt(t,e,i){let r=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),jr.crossVectors(i,si),jr.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),jr.crossVectors(i,si)),jr.normalize(),ll.crossVectors(si,jr),r[0]=jr.x,r[4]=ll.x,r[8]=si.x,r[1]=jr.y,r[5]=ll.y,r[9]=si.y,r[2]=jr.z,r[6]=ll.z,r[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],p=i[13],x=i[2],b=i[6],m=i[10],d=i[14],g=i[3],w=i[7],S=i[11],T=i[15],_=r[0],v=r[4],M=r[8],y=r[12],E=r[1],A=r[5],P=r[9],D=r[13],F=r[2],B=r[6],N=r[10],G=r[14],U=r[3],et=r[7],lt=r[11],dt=r[15];return s[0]=o*_+a*E+c*F+l*U,s[4]=o*v+a*A+c*B+l*et,s[8]=o*M+a*P+c*N+l*lt,s[12]=o*y+a*D+c*G+l*dt,s[1]=h*_+f*E+u*F+p*U,s[5]=h*v+f*A+u*B+p*et,s[9]=h*M+f*P+u*N+p*lt,s[13]=h*y+f*D+u*G+p*dt,s[2]=x*_+b*E+m*F+d*U,s[6]=x*v+b*A+m*B+d*et,s[10]=x*M+b*P+m*N+d*lt,s[14]=x*y+b*D+m*G+d*dt,s[3]=g*_+w*E+S*F+T*U,s[7]=g*v+w*A+S*B+T*et,s[11]=g*M+w*P+S*N+T*lt,s[15]=g*y+w*D+S*G+T*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],x=t[3],b=t[7],m=t[11],d=t[15];return x*(+s*c*f-r*l*f-s*a*u+i*l*u+r*a*p-i*c*p)+b*(+e*c*p-e*l*u+s*o*u-r*o*p+r*l*h-s*c*h)+m*(+e*l*f-e*a*p-s*o*f+i*o*p+s*a*h-i*l*h)+d*(-r*a*h-e*c*f+e*a*u+r*o*f-i*o*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],x=t[12],b=t[13],m=t[14],d=t[15],g=f*m*l-b*u*l+b*c*p-a*m*p-f*c*d+a*u*d,w=x*u*l-h*m*l-x*c*p+o*m*p+h*c*d-o*u*d,S=h*b*l-x*f*l+x*a*p-o*b*p-h*a*d+o*f*d,T=x*f*c-h*b*c-x*a*u+o*b*u+h*a*m-o*f*m,_=e*g+i*w+r*S+s*T;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=g*v,t[1]=(b*u*s-f*m*s-b*r*p+i*m*p+f*r*d-i*u*d)*v,t[2]=(a*m*s-b*c*s+b*r*l-i*m*l-a*r*d+i*c*d)*v,t[3]=(f*c*s-a*u*s-f*r*l+i*u*l+a*r*p-i*c*p)*v,t[4]=w*v,t[5]=(h*m*s-x*u*s+x*r*p-e*m*p-h*r*d+e*u*d)*v,t[6]=(x*c*s-o*m*s-x*r*l+e*m*l+o*r*d-e*c*d)*v,t[7]=(o*u*s-h*c*s+h*r*l-e*u*l-o*r*p+e*c*p)*v,t[8]=S*v,t[9]=(x*f*s-h*b*s-x*i*p+e*b*p+h*i*d-e*f*d)*v,t[10]=(o*b*s-x*a*s+x*i*l-e*b*l-o*i*d+e*a*d)*v,t[11]=(h*a*s-o*f*s-h*i*l+e*f*l+o*i*p-e*a*p)*v,t[12]=T*v,t[13]=(h*b*r-x*f*r+x*i*u-e*b*u-h*i*m+e*f*m)*v,t[14]=(x*a*r-o*b*r-x*i*c+e*b*c+o*i*m-e*a*m)*v,t[15]=(o*f*r-h*a*r+h*i*c-e*f*c-o*i*u+e*a*u)*v,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,f=a+a,u=s*l,p=s*h,x=s*f,b=o*h,m=o*f,d=a*f,g=c*l,w=c*h,S=c*f,T=i.x,_=i.y,v=i.z;return r[0]=(1-(b+d))*T,r[1]=(p+S)*T,r[2]=(x-w)*T,r[3]=0,r[4]=(p-S)*_,r[5]=(1-(u+d))*_,r[6]=(m+g)*_,r[7]=0,r[8]=(x+w)*v,r[9]=(m-g)*v,r[10]=(1-(u+b))*v,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Do.set(r[0],r[1],r[2]).length(),o=Do.set(r[4],r[5],r[6]).length(),a=Do.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Bi.copy(this);let l=1/s,h=1/o,f=1/a;return Bi.elements[0]*=l,Bi.elements[1]*=l,Bi.elements[2]*=l,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=f,Bi.elements[9]*=f,Bi.elements[10]*=f,e.setFromRotationMatrix(Bi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Hi,c=!1){let l=this.elements,h=2*s/(e-t),f=2*s/(i-r),u=(e+t)/(e-t),p=(i+r)/(i-r),x,b;if(c)x=s/(o-s),b=o*s/(o-s);else if(a===Hi)x=-(o+s)/(o-s),b=-2*o*s/(o-s);else if(a===$a)x=-o/(o-s),b=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Hi,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-r),u=-(e+t)/(e-t),p=-(i+r)/(i-r),x,b;if(c)x=1/(o-s),b=o/(o-s);else if(a===Hi)x=-2/(o-s),b=-(o+s)/(o-s);else if(a===$a)x=-1/(o-s),b=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Do=new O,Bi=new Ue,R1=new O(0,0,0),P1=new O(1,1,1),jr=new O,ll=new O,si=new O,Ld=new Ue,Dd=new Gi,Ti=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],u=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var ec=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I1=0,Ud=new O,Uo=new Gi,Mr=new Ue,hl=new O,qa=new O,L1=new O,D1=new Gi,Nd=new O(1,0,0),zd=new O(0,1,0),Fd=new O(0,0,1),Od={type:"added"},U1={type:"removed"},No={type:"childadded",child:null},gu={type:"childremoved",child:null},li=class n extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new Ti,i=new Gi,r=new O(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Zt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Uo.setFromAxisAngle(t,e),this.quaternion.multiply(Uo),this}rotateOnWorldAxis(t,e){return Uo.setFromAxisAngle(t,e),this.quaternion.premultiply(Uo),this}rotateX(t){return this.rotateOnAxis(Nd,t)}rotateY(t){return this.rotateOnAxis(zd,t)}rotateZ(t){return this.rotateOnAxis(Fd,t)}translateOnAxis(t,e){return Ud.copy(t).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nd,t)}translateY(t){return this.translateOnAxis(zd,t)}translateZ(t){return this.translateOnAxis(Fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hl.copy(t):hl.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mr.lookAt(qa,hl,this.up):Mr.lookAt(hl,qa,this.up),this.quaternion.setFromRotationMatrix(Mr),r&&(Mr.extractRotation(r.matrixWorld),Uo.setFromRotationMatrix(Mr),this.quaternion.premultiply(Uo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Od),No.child=t,this.dispatchEvent(No),No.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(U1),gu.child=t,this.dispatchEvent(gu),gu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Od),No.child=t,this.dispatchEvent(No),No.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,t,L1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,D1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};li.DEFAULT_UP=new O(0,1,0);li.DEFAULT_MATRIX_AUTO_UPDATE=!0;li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new O,Sr=new O,xu=new O,wr=new O,zo=new O,Fo=new O,kd=new O,bu=new O,yu=new O,_u=new O,vu=new Ye,Mu=new Ye,Su=new Ye,es=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Vi.subVectors(t,e),r.cross(Vi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Vi.subVectors(r,e),Sr.subVectors(i,e),xu.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(Sr),c=Vi.dot(xu),l=Sr.dot(Sr),h=Sr.dot(xu),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(l*c-a*h)*u,x=(o*h-a*c)*u;return s.set(1-p-x,x,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,wr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,wr.x),c.addScaledVector(o,wr.y),c.addScaledVector(a,wr.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return vu.setScalar(0),Mu.setScalar(0),Su.setScalar(0),vu.fromBufferAttribute(t,e),Mu.fromBufferAttribute(t,i),Su.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(vu,s.x),o.addScaledVector(Mu,s.y),o.addScaledVector(Su,s.z),o}static isFrontFacing(t,e,i,r){return Vi.subVectors(i,e),Sr.subVectors(t,e),Vi.cross(Sr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),Sr.subVectors(this.a,this.b),Vi.cross(Sr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;zo.subVectors(r,i),Fo.subVectors(s,i),bu.subVectors(t,i);let c=zo.dot(bu),l=Fo.dot(bu);if(c<=0&&l<=0)return e.copy(i);yu.subVectors(t,r);let h=zo.dot(yu),f=Fo.dot(yu);if(h>=0&&f<=h)return e.copy(r);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(zo,o);_u.subVectors(t,s);let p=zo.dot(_u),x=Fo.dot(_u);if(x>=0&&p<=x)return e.copy(s);let b=p*l-c*x;if(b<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(Fo,a);let m=h*x-p*f;if(m<=0&&f-h>=0&&p-x>=0)return kd.subVectors(s,r),a=(f-h)/(f-h+(p-x)),e.copy(r).addScaledVector(kd,a);let d=1/(m+b+u);return o=b*d,a=u*d,e.copy(i).addScaledVector(zo,o).addScaledVector(Fo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qr={h:0,s:0,l:0},ul={h:0,s:0,l:0};function wu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var pe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=he.workingColorSpace){if(t=w1(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=wu(o,s,t+1/3),this.g=wu(o,s,t),this.b=wu(o,s,t-1/3)}return he.colorSpaceToWorking(this,r),this}setStyle(t,e=ai){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ai){let i=kp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}copyLinearToSRGB(t){return this.r=Vo(t.r),this.g=Vo(t.g),this.b=Vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ai){return he.workingToColorSpace(Nn.copy(this),t),Math.round(se(Nn.r*255,0,255))*65536+Math.round(se(Nn.g*255,0,255))*256+Math.round(se(Nn.b*255,0,255))}getHexString(t=ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Nn.copy(this),e);let i=Nn.r,r=Nn.g,s=Nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=ai){he.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,i=Nn.g,r=Nn.b;return t!==ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Qr),this.setHSL(Qr.h+t,Qr.s+e,Qr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qr),t.getHSL(ul);let i=ou(Qr.h,ul.h,e),r=ou(Qr.s,ul.s,e),s=ou(Qr.l,ul.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new pe;pe.NAMES=kp;var N1=0,os=class extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Ar,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=El,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(i.blending=this.blending),this.side!==Er&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Tl&&(i.blendSrc=this.blendSrc),this.blendDst!==El&&(i.blendDst=this.blendDst),this.blendEquation!==rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Gs=class extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new O,fl=new ae,z1=0,zn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rl,this.updateRanges=[],this.gpuType=ar,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fl.fromBufferAttribute(this,e),fl.applyMatrix3(t),this.setXY(e,fl.x,fl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=nr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),r=we(r,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rl&&(t.usage=this.usage),t}};var nc=class extends zn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ic=class extends zn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var re=class extends zn{constructor(t,e,i){super(new Float32Array(t),e,i)}},F1=0,Si=new Ue,Tu=new li,Oo=new O,oi=new ss,Ya=new ss,wn=new O,He=class n extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($u(t)?ic:nc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,i){return Si.makeTranslation(t,e,i),this.applyMatrix4(Si),this}scale(t,e,i){return Si.makeScale(t,e,i),this.applyMatrix4(Si),this}lookAt(t){return Tu.lookAt(t),Tu.updateMatrix(),this.applyMatrix4(Tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oo).negate(),this.translate(Oo.x,Oo.y,Oo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ya.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(oi.min,Ya.min),oi.expandByPoint(wn),wn.addVectors(oi.max,Ya.max),oi.expandByPoint(wn)):(oi.expandByPoint(Ya.min),oi.expandByPoint(Ya.max))}oi.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)wn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(wn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)wn.fromBufferAttribute(a,l),c&&(Oo.fromBufferAttribute(t,l),wn.add(Oo)),r=Math.max(r,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let M=0;M<i.count;M++)a[M]=new O,c[M]=new O;let l=new O,h=new O,f=new O,u=new ae,p=new ae,x=new ae,b=new O,m=new O;function d(M,y,E){l.fromBufferAttribute(i,M),h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,E),u.fromBufferAttribute(s,M),p.fromBufferAttribute(s,y),x.fromBufferAttribute(s,E),h.sub(l),f.sub(l),p.sub(u),x.sub(u);let A=1/(p.x*x.y-x.x*p.y);isFinite(A)&&(b.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(A),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(A),a[M].add(b),a[y].add(b),a[E].add(b),c[M].add(m),c[y].add(m),c[E].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let M=0,y=g.length;M<y;++M){let E=g[M],A=E.start,P=E.count;for(let D=A,F=A+P;D<F;D+=3)d(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new O,S=new O,T=new O,_=new O;function v(M){T.fromBufferAttribute(r,M),_.copy(T);let y=a[M];w.copy(y),w.sub(T.multiplyScalar(T.dot(y))).normalize(),S.crossVectors(_,y);let A=S.dot(c[M])<0?-1:1;o.setXYZW(M,w.x,w.y,w.z,A)}for(let M=0,y=g.length;M<y;++M){let E=g[M],A=E.start,P=E.count;for(let D=A,F=A+P;D<F;D+=3)v(t.getX(D+0)),v(t.getX(D+1)),v(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,h=new O,f=new O;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),b=t.getX(u+1),m=t.getX(u+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),p=0,x=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?p=c[b]*a.data.stride+a.offset:p=c[b]*h;for(let d=0;d<h;d++)u[x++]=l[p++]}return new zn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=t(u,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],f=s[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bd=new Ue,Fs=new tc,dl=new Hs,Vd=new O,pl=new O,ml=new O,gl=new O,Eu=new O,xl=new O,Hd=new O,bl=new O,un=class extends li{constructor(t=new He,e=new Gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){xl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(Eu.fromBufferAttribute(f,t),o?xl.addScaledVector(Eu,h):xl.addScaledVector(Eu.sub(e),h))}e.add(xl)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(s),Fs.copy(t.ray).recast(t.near),!(dl.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(dl,Vd)===null||Fs.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(Bd.copy(s).invert(),Fs.copy(t.ray).applyMatrix4(Bd),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,b=u.length;x<b;x++){let m=u[x],d=o[m.materialIndex],g=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=g,T=w;S<T;S+=3){let _=a.getX(S),v=a.getX(S+1),M=a.getX(S+2);r=yl(this,d,t,i,l,h,f,_,v,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let m=x,d=b;m<d;m+=3){let g=a.getX(m),w=a.getX(m+1),S=a.getX(m+2);r=yl(this,o,t,i,l,h,f,g,w,S),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,b=u.length;x<b;x++){let m=u[x],d=o[m.materialIndex],g=Math.max(m.start,p.start),w=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=g,T=w;S<T;S+=3){let _=S,v=S+1,M=S+2;r=yl(this,d,t,i,l,h,f,_,v,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=x,d=b;m<d;m+=3){let g=m,w=m+1,S=m+2;r=yl(this,o,t,i,l,h,f,g,w,S),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function O1(n,t,e,i,r,s,o,a){let c;if(t.side===Pn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Er,a),c===null)return null;bl.copy(a),bl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(bl);return l<e.near||l>e.far?null:{distance:l,point:bl.clone(),object:n}}function yl(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,pl),n.getVertexPosition(c,ml),n.getVertexPosition(l,gl);let h=O1(n,t,e,i,pl,ml,gl,Hd);if(h){let f=new O;es.getBarycoord(Hd,pl,ml,gl,f),r&&(h.uv=es.getInterpolatedAttribute(r,a,c,l,f,new ae)),s&&(h.uv1=es.getInterpolatedAttribute(s,a,c,l,f,new ae)),o&&(h.normal=es.getInterpolatedAttribute(o,a,c,l,f,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new O,materialIndex:0};es.getNormal(pl,ml,gl,u.normal),h.face=u,h.barycoord=f}return h}var as=class n extends He{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,p=0;x("z","y","x",-1,-1,i,e,t,o,s,0),x("z","y","x",1,-1,i,e,-t,o,s,1),x("x","z","y",1,1,t,i,e,r,o,2),x("x","z","y",1,-1,t,i,-e,r,o,3),x("x","y","z",1,-1,t,e,i,r,s,4),x("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function x(b,m,d,g,w,S,T,_,v,M,y){let E=S/v,A=T/M,P=S/2,D=T/2,F=_/2,B=v+1,N=M+1,G=0,U=0,et=new O;for(let lt=0;lt<N;lt++){let dt=lt*A-D;for(let Yt=0;Yt<B;Yt++){let qt=Yt*E-P;et[b]=qt*g,et[m]=dt*w,et[d]=F,l.push(et.x,et.y,et.z),et[b]=0,et[m]=0,et[d]=_>0?1:-1,h.push(et.x,et.y,et.z),f.push(Yt/v),f.push(1-lt/M),G+=1}}for(let lt=0;lt<M;lt++)for(let dt=0;dt<v;dt++){let Yt=u+dt+B*lt,qt=u+dt+B*(lt+1),ge=u+(dt+1)+B*(lt+1),le=u+(dt+1)+B*lt;c.push(Yt,qt,le),c.push(qt,ge,le),U+=6}a.addGroup(p,U,y),p+=U,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Fn(n){let t={};for(let e=0;e<n.length;e++){let i=$s(n[e]);for(let r in i)t[r]=i[r]}return t}function k1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ju(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Bp={clone:$s,merge:Fn},B1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B1,this.fragmentShader=V1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=k1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},rc=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new O,Gd=new ae,Wd=new ae,hn=class extends rc{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(su*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pl*2*Math.atan(Math.tan(su*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Gd,Wd),e.subVectors(Wd,Gd)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(su*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ko=-90,Bo=1,Ul=class extends li{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hn(ko,Bo,t,e);r.layers=this.layers,this.add(r);let s=new hn(ko,Bo,t,e);s.layers=this.layers,this.add(s);let o=new hn(ko,Bo,t,e);o.layers=this.layers,this.add(o);let a=new hn(ko,Bo,t,e);a.layers=this.layers,this.add(a);let c=new hn(ko,Bo,t,e);c.layers=this.layers,this.add(c);let l=new hn(ko,Bo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},sc=class extends Vn{constructor(t=[],e=Ks,i,r,s,o,a,c,l,h){super(t,e,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nl=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new sc(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new as(5,5,5),s=new ye({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Rr});s.uniforms.tEquirect.value=e;let o=new un(r,s),a=e.minFilter;return e.minFilter===sr&&(e.minFilter=ci),new Ul(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},De=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},H1={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,i),d=this._getHandJoint(l,b);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&u>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H1)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Ws=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},zl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new O,cs=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=nr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=nr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=nr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=nr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=nr(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),r=we(r,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new zn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var oc=class extends Vn{constructor(t=null,e=1,i=1,r,s,o,a,c,l=Jn,h=Jn,f,u){super(null,o,a,c,l,h,r,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Au=new O,G1=new O,W1=new Zt,er=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Au.subVectors(i,e).cross(G1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Au),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||W1.getNormalMatrix(t),r=this.coplanarPoint(Au).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new Hs,X1=new ae(.5,.5),_l=new O,ac=class{constructor(t=new er,e=new er,i=new er,r=new er,s=new er,o=new er){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hi,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],u=s[6],p=s[7],x=s[8],b=s[9],m=s[10],d=s[11],g=s[12],w=s[13],S=s[14],T=s[15];if(r[0].setComponents(l-o,p-h,d-x,T-g).normalize(),r[1].setComponents(l+o,p+h,d+x,T+g).normalize(),r[2].setComponents(l+a,p+f,d+b,T+w).normalize(),r[3].setComponents(l-a,p-f,d-b,T-w).normalize(),i)r[4].setComponents(c,u,m,S).normalize(),r[5].setComponents(l-c,p-u,d-m,T-S).normalize();else if(r[4].setComponents(l-c,p-u,d-m,T-S).normalize(),e===Hi)r[5].setComponents(l+c,p+u,d+m,T+S).normalize();else if(e===$a)r[5].setComponents(c,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=X1.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(_l.x=r.normal.x>0?t.max.x:t.min.x,_l.y=r.normal.y>0?t.max.y:t.min.y,_l.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(_l)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yo=class extends os{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fl=new O,Ol=new O,Xd=new Ue,Za=new tc,vl=new Hs,Cu=new O,qd=new O,kl=class extends li{constructor(t=new He,e=new Yo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Fl.fromBufferAttribute(e,r-1),Ol.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Fl.distanceTo(Ol);t.setAttribute("lineDistance",new re(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(r),vl.radius+=s,t.ray.intersectsSphere(vl)===!1)return;Xd.copy(r).invert(),Za.copy(t.ray).applyMatrix4(Xd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let b=p,m=x-1;b<m;b+=l){let d=h.getX(b),g=h.getX(b+1),w=Ml(this,t,Za,c,d,g,b);w&&e.push(w)}if(this.isLineLoop){let b=h.getX(x-1),m=h.getX(p),d=Ml(this,t,Za,c,b,m,x-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let b=p,m=x-1;b<m;b+=l){let d=Ml(this,t,Za,c,b,b+1,b);d&&e.push(d)}if(this.isLineLoop){let b=Ml(this,t,Za,c,x-1,p,x-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ml(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(Fl.fromBufferAttribute(a,r),Ol.fromBufferAttribute(a,s),e.distanceSqToSegment(Fl,Ol,Cu,qd)>i)return;Cu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Cu);if(!(l<t.near||l>t.far))return{distance:l,point:qd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Yd=new O,Zd=new O,Xs=class extends kl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)Yd.fromBufferAttribute(e,r),Zd.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Yd.distanceTo(Zd);t.setAttribute("lineDistance",new re(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var en=class extends Vn{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cc=class extends Vn{constructor(t,e,i=fs,r,s,o,a=Jn,c=Jn,l,h=Go,f=1){if(h!==Go&&h!==jo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lc=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var qs=class n extends He{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],p=[],x=0,b=[],m=i/2,d=0;g(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(p,2));function g(){let S=new O,T=new O,_=0,v=(e-t)/i;for(let M=0;M<=s;M++){let y=[],E=M/s,A=E*(e-t)+t;for(let P=0;P<=r;P++){let D=P/r,F=D*c+a,B=Math.sin(F),N=Math.cos(F);T.x=A*B,T.y=-E*i+m,T.z=A*N,f.push(T.x,T.y,T.z),S.set(B,v,N).normalize(),u.push(S.x,S.y,S.z),p.push(D,1-E),y.push(x++)}b.push(y)}for(let M=0;M<r;M++)for(let y=0;y<s;y++){let E=b[y][M],A=b[y+1][M],P=b[y+1][M+1],D=b[y][M+1];(t>0||y!==0)&&(h.push(E,A,D),_+=3),(e>0||y!==s-1)&&(h.push(A,P,D),_+=3)}l.addGroup(d,_,0),d+=_}function w(S){let T=x,_=new ae,v=new O,M=0,y=S===!0?t:e,E=S===!0?1:-1;for(let P=1;P<=r;P++)f.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),x++;let A=x;for(let P=0;P<=r;P++){let F=P/r*c+a,B=Math.cos(F),N=Math.sin(F);v.x=y*N,v.y=m*E,v.z=y*B,f.push(v.x,v.y,v.z),u.push(0,E,0),_.x=B*.5+.5,_.y=N*.5*E+.5,p.push(_.x,_.y),x++}for(let P=0;P<r;P++){let D=T+P,F=A+P;S===!0?h.push(F,F+1,D):h.push(F+1,F,D),M+=3}l.addGroup(d,M,S===!0?1:2),d+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bl=class n extends He{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(s.slice(),3)),this.setAttribute("uv",new re(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let w=new O,S=new O,T=new O;for(let _=0;_<e.length;_+=3)p(e[_+0],w),p(e[_+1],S),p(e[_+2],T),c(w,S,T,g)}function c(g,w,S,T){let _=T+1,v=[];for(let M=0;M<=_;M++){v[M]=[];let y=g.clone().lerp(S,M/_),E=w.clone().lerp(S,M/_),A=_-M;for(let P=0;P<=A;P++)P===0&&M===_?v[M][P]=y:v[M][P]=y.clone().lerp(E,P/A)}for(let M=0;M<_;M++)for(let y=0;y<2*(_-M)-1;y++){let E=Math.floor(y/2);y%2===0?(u(v[M][E+1]),u(v[M+1][E]),u(v[M][E])):(u(v[M][E+1]),u(v[M+1][E+1]),u(v[M+1][E]))}}function l(g){let w=new O;for(let S=0;S<s.length;S+=3)w.x=s[S+0],w.y=s[S+1],w.z=s[S+2],w.normalize().multiplyScalar(g),s[S+0]=w.x,s[S+1]=w.y,s[S+2]=w.z}function h(){let g=new O;for(let w=0;w<s.length;w+=3){g.x=s[w+0],g.y=s[w+1],g.z=s[w+2];let S=m(g)/2/Math.PI+.5,T=d(g)/Math.PI+.5;o.push(S,1-T)}x(),f()}function f(){for(let g=0;g<o.length;g+=6){let w=o[g+0],S=o[g+2],T=o[g+4],_=Math.max(w,S,T),v=Math.min(w,S,T);_>.9&&v<.1&&(w<.2&&(o[g+0]+=1),S<.2&&(o[g+2]+=1),T<.2&&(o[g+4]+=1))}}function u(g){s.push(g.x,g.y,g.z)}function p(g,w){let S=g*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function x(){let g=new O,w=new O,S=new O,T=new O,_=new ae,v=new ae,M=new ae;for(let y=0,E=0;y<s.length;y+=9,E+=6){g.set(s[y+0],s[y+1],s[y+2]),w.set(s[y+3],s[y+4],s[y+5]),S.set(s[y+6],s[y+7],s[y+8]),_.set(o[E+0],o[E+1]),v.set(o[E+2],o[E+3]),M.set(o[E+4],o[E+5]),T.copy(g).add(w).add(S).divideScalar(3);let A=m(T);b(_,E+0,g,A),b(v,E+2,w,A),b(M,E+4,S,A)}}function b(g,w,S,T){T<0&&g.x===1&&(o[w]=g.x-1),S.x===0&&S.z===0&&(o[w]=T/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},hc=class n extends Bl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var hi=class n extends He{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,f=t/a,u=e/c,p=[],x=[],b=[],m=[];for(let d=0;d<h;d++){let g=d*u-o;for(let w=0;w<l;w++){let S=w*f-s;x.push(S,-g,0),b.push(0,0,1),m.push(w/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let g=0;g<a;g++){let w=g+l*d,S=g+l*(d+1),T=g+1+l*(d+1),_=g+1+l*d;p.push(w,S,_),p.push(S,T,_)}this.setIndex(p),this.setAttribute("position",new re(x,3)),this.setAttribute("normal",new re(b,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},uc=class n extends He{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],f=t,u=(e-t)/r,p=new O,x=new ae;for(let b=0;b<=r;b++){for(let m=0;m<=i;m++){let d=s+m/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}f+=u}for(let b=0;b<r;b++){let m=b*(i+1);for(let d=0;d<i;d++){let g=d+m,w=g,S=g+i+1,T=g+i+2,_=g+1;a.push(w,S,_),a.push(S,T,_)}}this.setIndex(a),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Zo=class n extends He{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new O,u=new O,p=[],x=[],b=[],m=[];for(let d=0;d<=i;d++){let g=[],w=d/i,S=0;d===0&&o===0?S=.5/e:d===i&&c===Math.PI&&(S=-.5/e);for(let T=0;T<=e;T++){let _=T/e;f.x=-t*Math.cos(r+_*s)*Math.sin(o+w*a),f.y=t*Math.cos(o+w*a),f.z=t*Math.sin(r+_*s)*Math.sin(o+w*a),x.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(_+S,1-w),g.push(l++)}h.push(g)}for(let d=0;d<i;d++)for(let g=0;g<e;g++){let w=h[d][g+1],S=h[d][g],T=h[d+1][g],_=h[d+1][g+1];(d!==0||o>0)&&p.push(w,S,_),(d!==i-1||c<Math.PI)&&p.push(S,T,_)}this.setIndex(p),this.setAttribute("position",new re(x,3)),this.setAttribute("normal",new re(b,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ls=class n extends He{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new O,f=new O,u=new O;for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let b=x/r*s,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(b),f.y=(t+e*Math.cos(m))*Math.sin(b),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(b),h.y=t*Math.sin(b),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(x/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=r;x++){let b=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,d=(r+1)*(p-1)+x,g=(r+1)*p+x;o.push(b,m,g),o.push(m,d,g)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Vl=class extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function q1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ys=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends Ys{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pu:s=t,a=2*e-i;break;case Iu:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Pu:o=t,c=2*i-e;break;case Iu:o=1,c=i+r[1]-r[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(i-e)/(r-e),b=x*x,m=b*x,d=-u*m+2*u*b-u*x,g=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*x+1,w=(-1-p)*m+(1.5+p)*b+.5*x,S=p*m-p*b;for(let T=0;T!==a;++T)s[T]=d*o[h+T]+g*o[l+T]+w*o[c+T]+S*o[f+T];return s}},Wl=class extends Ys{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(r-e),f=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*f+o[c+u]*h;return s}},Xl=class extends Ys{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ui=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sl(e,this.TimeBufferType),this.values=Sl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Sl(t.times,Array),values:Sl(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ka:e=this.InterpolantFactoryMethodDiscrete;break;case Cl:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&q1(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===wl,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let f=a*i,u=f-i,p=f+i;for(let x=0;x!==i;++x){let b=e[f+x];if(b!==e[u+x]||b!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Cl;var hs=class extends ui{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ka;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends ui{constructor(t,e,i,r){super(t,e,i,r)}};ql.prototype.ValueTypeName="color";var Yl=class extends ui{constructor(t,e,i,r){super(t,e,i,r)}};Yl.prototype.ValueTypeName="number";var Zl=class extends Ys{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)Gi.slerpFlat(s,0,o,l-a,o,l,c);return s}},fc=class extends ui{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};fc.prototype.ValueTypeName="quaternion";fc.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends ui{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Ka;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends ui{constructor(t,e,i,r){super(t,e,i,r)}};Kl.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vp=new Jl,$l=class{constructor(t){this.manager=t!==void 0?t:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var jl=class extends rc{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var dc=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ql=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Qu="\\[\\]\\.:\\/",Y1=new RegExp("["+Qu+"]","g"),tf="[^"+Qu+"]",Z1="[^"+Qu.replace("\\.","")+"]",K1=/((?:WC+[\/:])*)/.source.replace("WC",tf),J1=/(WCOD+)?/.source.replace("WCOD",Z1),$1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),j1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),Q1=new RegExp("^"+K1+J1+$1+j1+"$"),tg=["material","materials","bones","map"],Du=class{constructor(t,e,i){let r=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Y1,"")}static parseTrackName(t){let e=Q1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);tg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Du;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var pc=class extends zl{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};function ef(n,t,e,i){let r=eg(i);switch(e){case Wu:return n*t;case qu:return n*t/r.components*r.byteLength;case dh:return n*t/r.components*r.byteLength;case Yu:return n*t*2/r.components*r.byteLength;case ph:return n*t*2/r.components*r.byteLength;case Xu:return n*t*3/r.components*r.byteLength;case Ei:return n*t*4/r.components*r.byteLength;case mh:return n*t*4/r.components*r.byteLength;case xc:case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yc:case _c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xh:case yh:return Math.max(n,16)*Math.max(t,8)/4;case gh:case bh:return Math.max(n,8)*Math.max(t,8)/2;case _h:case vh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fh:case Oh:case kh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bh:case Vh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Hh:case Gh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eg(n){switch(n){case or:case Bu:return{byteLength:1,components:1};case Ko:case Vu:case Jo:return{byteLength:2,components:1};case uh:case fh:return{byteLength:2,components:4};case fs:case hh:case ar:return{byteLength:4,components:1};case Hu:case Gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function um(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function ig(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<f.length;p++){let x=f[u],b=f[p];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++u,f[u]=b)}f.length=u+1;for(let p=0,x=f.length;p<x;p++){let b=f[p];n.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sg=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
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
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fg=`#ifdef USE_BATCHING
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
#endif`,dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ag=`#define PI 3.141592653589793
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
} // validated`,Cg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rg=`vec3 transformedNormal = objectNormal;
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
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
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
}`,qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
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
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,$g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e2=`PhysicalMaterial material;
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
#endif`,n2=`struct PhysicalMaterial {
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
}`,i2=`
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
#endif`,r2=`#if defined( RE_IndirectDiffuse )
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
#endif`,s2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d2=`#if defined( USE_POINTS_UV )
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
#endif`,p2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y2=`#ifdef USE_MORPHTARGETS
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
#endif`,_2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,E2=`#ifdef USE_NORMALMAP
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
#endif`,A2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H2=`float getShadowMask() {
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
}`,G2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W2=`#ifdef USE_SKINNING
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
#endif`,X2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q2=`#ifdef USE_SKINNING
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
#endif`,Y2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$2=`#ifdef USE_TRANSMISSION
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
#endif`,j2=`#ifdef USE_TRANSMISSION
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
#endif`,Q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rx=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
}`,ux=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,bx=`uniform vec3 diffuse;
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
}`,yx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
}`,vx=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,wx=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,Ex=`#define PHONG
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
}`,Ax=`#define STANDARD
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
}`,Cx=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Px=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,Nx=`uniform float rotation;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:rg,alphahash_pars_fragment:sg,alphamap_fragment:og,alphamap_pars_fragment:ag,alphatest_fragment:cg,alphatest_pars_fragment:lg,aomap_fragment:hg,aomap_pars_fragment:ug,batching_pars_vertex:fg,batching_vertex:dg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:bg,clipping_planes_fragment:yg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:vg,clipping_planes_vertex:Mg,color_fragment:Sg,color_pars_fragment:wg,color_pars_vertex:Tg,color_vertex:Eg,common:Ag,cube_uv_reflection_fragment:Cg,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Pg,displacementmap_vertex:Ig,emissivemap_fragment:Lg,emissivemap_pars_fragment:Dg,colorspace_fragment:Ug,colorspace_pars_fragment:Ng,envmap_fragment:zg,envmap_common_pars_fragment:Fg,envmap_pars_fragment:Og,envmap_pars_vertex:kg,envmap_physical_pars_fragment:Jg,envmap_vertex:Bg,fog_vertex:Vg,fog_pars_vertex:Hg,fog_fragment:Gg,fog_pars_fragment:Wg,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:qg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:Zg,lights_pars_begin:Kg,lights_toon_fragment:$g,lights_toon_pars_fragment:jg,lights_phong_fragment:Qg,lights_phong_pars_fragment:t2,lights_physical_fragment:e2,lights_physical_pars_fragment:n2,lights_fragment_begin:i2,lights_fragment_maps:r2,lights_fragment_end:s2,logdepthbuf_fragment:o2,logdepthbuf_pars_fragment:a2,logdepthbuf_pars_vertex:c2,logdepthbuf_vertex:l2,map_fragment:h2,map_pars_fragment:u2,map_particle_fragment:f2,map_particle_pars_fragment:d2,metalnessmap_fragment:p2,metalnessmap_pars_fragment:m2,morphinstance_vertex:g2,morphcolor_vertex:x2,morphnormal_vertex:b2,morphtarget_pars_vertex:y2,morphtarget_vertex:_2,normal_fragment_begin:v2,normal_fragment_maps:M2,normal_pars_fragment:S2,normal_pars_vertex:w2,normal_vertex:T2,normalmap_pars_fragment:E2,clearcoat_normal_fragment_begin:A2,clearcoat_normal_fragment_maps:C2,clearcoat_pars_fragment:R2,iridescence_pars_fragment:P2,opaque_fragment:I2,packing:L2,premultiplied_alpha_fragment:D2,project_vertex:U2,dithering_fragment:N2,dithering_pars_fragment:z2,roughnessmap_fragment:F2,roughnessmap_pars_fragment:O2,shadowmap_pars_fragment:k2,shadowmap_pars_vertex:B2,shadowmap_vertex:V2,shadowmask_pars_fragment:H2,skinbase_vertex:G2,skinning_pars_vertex:W2,skinning_vertex:X2,skinnormal_vertex:q2,specularmap_fragment:Y2,specularmap_pars_fragment:Z2,tonemapping_fragment:K2,tonemapping_pars_fragment:J2,transmission_fragment:$2,transmission_pars_fragment:j2,uv_pars_fragment:Q2,uv_pars_vertex:tx,uv_vertex:ex,worldpos_vertex:nx,background_vert:ix,background_frag:rx,backgroundCube_vert:sx,backgroundCube_frag:ox,cube_vert:ax,cube_frag:cx,depth_vert:lx,depth_frag:hx,distanceRGBA_vert:ux,distanceRGBA_frag:fx,equirect_vert:dx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:gx,meshbasic_vert:xx,meshbasic_frag:bx,meshlambert_vert:yx,meshlambert_frag:_x,meshmatcap_vert:vx,meshmatcap_frag:Mx,meshnormal_vert:Sx,meshnormal_frag:wx,meshphong_vert:Tx,meshphong_frag:Ex,meshphysical_vert:Ax,meshphysical_frag:Cx,meshtoon_vert:Rx,meshtoon_frag:Px,points_vert:Ix,points_frag:Lx,shadow_vert:Dx,shadow_frag:Ux,sprite_vert:Nx,sprite_frag:zx},mt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},cr={basic:{uniforms:Fn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Fn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Fn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Fn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Fn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Fn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Fn([mt.points,mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Fn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Fn([mt.common,mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Fn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Fn([mt.sprite,mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Fn([mt.common,mt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Fn([mt.lights,mt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};cr.physical={uniforms:Fn([cr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Wh={r:0,b:0,g:0},js=new Ti,Fx=new Ue;function Ox(n,t,e,i,r,s,o){let a=new pe(0),c=s===!0?0:1,l,h,f=null,u=0,p=null;function x(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function b(w){let S=!1,T=x(w);T===null?d(a,c):T&&T.isColor&&(d(T,1),S=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,S){let T=x(S);T&&(T.isCubeTexture||T.mapping===mc)?(h===void 0&&(h=new un(new as(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:$s(cr.backgroundCube.uniforms),vertexShader:cr.backgroundCube.vertexShader,fragmentShader:cr.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,v,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),js.copy(S.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(js)),h.material.toneMapped=he.getTransfer(T.colorSpace)!==be,(f!==T||u!==T.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=T,u=T.version,p=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new un(new hi(2,2),new ye({name:"BackgroundMaterial",uniforms:$s(cr.background.uniforms),vertexShader:cr.background.vertexShader,fragmentShader:cr.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=he.getTransfer(T.colorSpace)!==be,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||u!==T.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=T,u=T.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function d(w,S){w.getRGB(Wh,ju(n)),i.buffers.color.setClear(Wh.r,Wh.g,Wh.b,S,o)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),c=S,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,d(a,c)},render:b,addToRenderList:m,dispose:g}}function kx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(E,A,P,D,F){let B=!1,N=f(D,P,A);s!==N&&(s=N,l(s.object)),B=p(E,D,P,F),B&&x(E,D,P,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,S(E,A,P,D),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function f(E,A,P){let D=P.wireframe===!0,F=i[E.id];F===void 0&&(F={},i[E.id]=F);let B=F[A.id];B===void 0&&(B={},F[A.id]=B);let N=B[D];return N===void 0&&(N=u(c()),B[D]=N),N}function u(E){let A=[],P=[],D=[];for(let F=0;F<e;F++)A[F]=0,P[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:D,object:E,attributes:{},index:null}}function p(E,A,P,D){let F=s.attributes,B=A.attributes,N=0,G=P.getAttributes();for(let U in G)if(G[U].location>=0){let lt=F[U],dt=B[U];if(dt===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(dt=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(dt=E.instanceColor)),lt===void 0||lt.attribute!==dt||dt&&lt.data!==dt.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function x(E,A,P,D){let F={},B=A.attributes,N=0,G=P.getAttributes();for(let U in G)if(G[U].location>=0){let lt=B[U];lt===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(lt=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(lt=E.instanceColor));let dt={};dt.attribute=lt,lt&&lt.data&&(dt.data=lt.data),F[U]=dt,N++}s.attributes=F,s.attributesNum=N,s.index=D}function b(){let E=s.newAttributes;for(let A=0,P=E.length;A<P;A++)E[A]=0}function m(E){d(E,0)}function d(E,A){let P=s.newAttributes,D=s.enabledAttributes,F=s.attributeDivisors;P[E]=1,D[E]===0&&(n.enableVertexAttribArray(E),D[E]=1),F[E]!==A&&(n.vertexAttribDivisor(E,A),F[E]=A)}function g(){let E=s.newAttributes,A=s.enabledAttributes;for(let P=0,D=A.length;P<D;P++)A[P]!==E[P]&&(n.disableVertexAttribArray(P),A[P]=0)}function w(E,A,P,D,F,B,N){N===!0?n.vertexAttribIPointer(E,A,P,F,B):n.vertexAttribPointer(E,A,P,D,F,B)}function S(E,A,P,D){b();let F=D.attributes,B=P.getAttributes(),N=A.defaultAttributeValues;for(let G in B){let U=B[G];if(U.location>=0){let et=F[G];if(et===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(et=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(et=E.instanceColor)),et!==void 0){let lt=et.normalized,dt=et.itemSize,Yt=t.get(et);if(Yt===void 0)continue;let qt=Yt.buffer,ge=Yt.type,le=Yt.bytesPerElement,Q=ge===n.INT||ge===n.UNSIGNED_INT||et.gpuType===hh;if(et.isInterleavedBufferAttribute){let it=et.data,H=it.stride,q=et.offset;if(it.isInstancedInterleavedBuffer){for(let ut=0;ut<U.locationSize;ut++)d(U.location+ut,it.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ut=0;ut<U.locationSize;ut++)m(U.location+ut);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let ut=0;ut<U.locationSize;ut++)w(U.location+ut,dt/U.locationSize,ge,lt,H*le,(q+dt/U.locationSize*ut)*le,Q)}else{if(et.isInstancedBufferAttribute){for(let it=0;it<U.locationSize;it++)d(U.location+it,et.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let it=0;it<U.locationSize;it++)m(U.location+it);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let it=0;it<U.locationSize;it++)w(U.location+it,dt/U.locationSize,ge,lt,dt*le,dt/U.locationSize*it*le,Q)}}else if(N!==void 0){let lt=N[G];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(U.location,lt);break;case 3:n.vertexAttrib3fv(U.location,lt);break;case 4:n.vertexAttrib4fv(U.location,lt);break;default:n.vertexAttrib1fv(U.location,lt)}}}}g()}function T(){M();for(let E in i){let A=i[E];for(let P in A){let D=A[P];for(let F in D)h(D[F].object),delete D[F];delete A[P]}delete i[E]}}function _(E){if(i[E.id]===void 0)return;let A=i[E.id];for(let P in A){let D=A[P];for(let F in D)h(D[F].object),delete D[F];delete A[P]}delete i[E.id]}function v(E){for(let A in i){let P=i[A];if(P[E.id]===void 0)continue;let D=P[E.id];for(let F in D)h(D[F].object),delete D[F];delete P[E.id]}}function M(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:M,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:m,disableUnusedAttributes:g}}function Bx(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x];e.update(p,i,1)}function c(l,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],h[x],u[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,f);let x=0;for(let b=0;b<f;b++)x+=h[b]*u[b];e.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Vx(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==Ei&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===Jo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==or&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==ar&&!M)}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:g,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:T,maxSamples:_}}function Hx(n){let t=this,e=null,i=0,r=!1,s=!1,o=new er,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||r;return r=u,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let x=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!r||x===null||x.length===0||s&&!m)s?h(null):l();else{let g=s?0:i,w=g*4,S=d.clippingState||null;c.value=S,S=h(x,u,w,p);for(let T=0;T!==w;++T)S[T]=e[T];d.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,x){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=c.value,x!==!0||m===null){let d=p+b*4,g=u.matrixWorldInverse;a.getNormalMatrix(g),(m===null||m.length<d)&&(m=new Float32Array(d));for(let w=0,S=p;w!==b;++w,S+=4)o.copy(f[w]).applyMatrix4(g,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}function Gx(n){let t=new WeakMap;function e(o,a){return a===ah?o.mapping=Ks:a===ch&&(o.mapping=Js),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ah||a===ch)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Nl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var ta=4,Hp=[.125,.215,.35,.446,.526,.582],eo=20,nf=new jl,Gp=new pe,rf=null,sf=0,of=0,af=!1,to=(1+Math.sqrt(5))/2,Qo=1/to,Wp=[new O(-to,Qo,0),new O(to,Qo,0),new O(-Qo,0,to),new O(Qo,0,to),new O(0,to,-Qo),new O(0,to,Qo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Wx=new O,Yh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=Wx}=s;rf=this._renderer.getRenderTarget(),sf=this._renderer.getActiveCubeFace(),of=this._renderer.getActiveMipmapLevel(),af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rf,sf,of),this._renderer.xr.enabled=af,t.scissorTest=!1,Xh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rf=this._renderer.getRenderTarget(),sf=this._renderer.getActiveCubeFace(),of=this._renderer.getActiveMipmapLevel(),af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:Jo,format:Ei,colorSpace:Vs,depthBuffer:!1},r=Xp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xp(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xx(s)),this._blurMaterial=qx(s,t,e)}return r}_compileMaterial(t){let e=new un(this._lodPlanes[0],t);this._renderer.compile(e,nf)}_sceneToCubeUV(t,e,i,r,s){let c=new hn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Gp),f.toneMapping=Pr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let b=new Gs({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),m=new un(new as,b),d=!1,g=t.background;g?g.isColor&&(b.color.copy(g),t.background=null,d=!0):(b.color.copy(Gp),d=!0);for(let w=0;w<6;w++){let S=w%3;S===0?(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[w],s.y,s.z)):S===1?(c.up.set(0,0,l[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[w],s.z)):(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[w]));let T=this._cubeSize;Xh(r,S*T,w>2?T:0,T,T),f.setRenderTarget(r),d&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Ks||t.mapping===Js;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new un(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;Xh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,nf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wp[(r-s-1)%Wp.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new un(this._lodPlanes[r],l),u=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*eo-1),b=s/x,m=isFinite(s)?1+Math.floor(h*b):eo;m>eo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${eo}`);let d=[],g=0;for(let v=0;v<eo;++v){let M=v/b,y=Math.exp(-M*M/2);d.push(y),v===0?g+=y:v<m&&(g+=2*y)}for(let v=0;v<d.length;v++)d[v]=d[v]/g;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:w}=this;u.dTheta.value=x,u.mipInt.value=w-i;let S=this._sizeLods[r],T=3*S*(r>w-ta?r-w+ta:0),_=4*(this._cubeSize-S);Xh(e,T,_,3*S,2*S),c.setRenderTarget(e),c.render(f,nf)}};function Xx(n){let t=[],e=[],i=[],r=n,s=n-ta+1+Hp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-ta?c=Hp[o-n+ta-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,x=6,b=3,m=2,d=1,g=new Float32Array(b*x*p),w=new Float32Array(m*x*p),S=new Float32Array(d*x*p);for(let _=0;_<p;_++){let v=_%3*2/3-1,M=_>2?0:-1,y=[v,M,0,v+2/3,M,0,v+2/3,M+1,0,v,M,0,v+2/3,M+1,0,v,M+1,0];g.set(y,b*x*_),w.set(u,m*x*_);let E=[_,_,_,_,_,_];S.set(E,d*x*_)}let T=new He;T.setAttribute("position",new zn(g,b)),T.setAttribute("uv",new zn(w,m)),T.setAttribute("faceIndex",new zn(S,d)),t.push(T),r>ta&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Xp(n,t,e){let i=new wi(n,t,e);return i.texture.mapping=mc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xh(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function qx(n,t,e){let i=new Float32Array(eo),r=new O(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:eo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xf(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function qp(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xf(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function Yp(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function xf(){return`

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
	`}function Yx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ah||c===ch,h=c===Ks||c===Js;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Yh(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&r(p)?(e===null&&(e=new Yh(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Zx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Wo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Kx(n,t,e,i){let r={},s=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",o),delete r[u.id];let p=s.get(u);p&&(t.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER)}function l(f){let u=[],p=f.index,x=f.attributes.position,b=0;if(p!==null){let g=p.array;b=p.version;for(let w=0,S=g.length;w<S;w+=3){let T=g[w+0],_=g[w+1],v=g[w+2];u.push(T,_,_,v,v,T)}}else if(x!==void 0){let g=x.array;b=x.version;for(let w=0,S=g.length/3-1;w<S;w+=3){let T=w+0,_=w+1,v=w+2;u.push(T,_,_,v,v,T)}}else return;let m=new($u(u)?ic:nc)(u,1);m.version=b;let d=s.get(f);d&&t.remove(d),s.set(f,m)}function h(f){let u=s.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Jx(n,t,e){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,p){n.drawElements(i,p,s,u*o),e.update(p,i,1)}function l(u,p,x){x!==0&&(n.drawElementsInstanced(i,p,s,u*o,x),e.update(p,i,x))}function h(u,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];e.update(m,i,1)}function f(u,p,x,b){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/o,p[d],b[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,u,0,b,0,x);let d=0;for(let g=0;g<x;g++)d+=p[g]*b[g];e.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function $x(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function jx(n,t,e){let i=new WeakMap,r=new Ye;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let y=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],w=0;p===!0&&(w=1),x===!0&&(w=2),b===!0&&(w=3);let S=a.attributes.position.count*w,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*T*4*f),v=new Qa(_,S,T,f);v.type=ar,v.needsUpdate=!0;let M=w*4;for(let E=0;E<f;E++){let A=m[E],P=d[E],D=g[E],F=S*T*4*E;for(let B=0;B<A.count;B++){let N=B*M;p===!0&&(r.fromBufferAttribute(A,B),_[F+N+0]=r.x,_[F+N+1]=r.y,_[F+N+2]=r.z,_[F+N+3]=0),x===!0&&(r.fromBufferAttribute(P,B),_[F+N+4]=r.x,_[F+N+5]=r.y,_[F+N+6]=r.z,_[F+N+7]=0),b===!0&&(r.fromBufferAttribute(D,B),_[F+N+8]=r.x,_[F+N+9]=r.y,_[F+N+10]=r.z,_[F+N+11]=D.itemSize===4?r.w:1)}}u={count:f,texture:v,size:new ae(S,T)},i.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Qx(n,t,e,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var fm=new Vn,Zp=new cc(1,1),dm=new Qa,pm=new Dl,mm=new sc,Kp=[],Jp=[],$p=new Float32Array(16),jp=new Float32Array(9),Qp=new Float32Array(4);function na(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Kp[r];if(s===void 0&&(s=new Float32Array(r),Kp[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Kh(n,t){let e=Jp[t];e===void 0&&(e=new Int32Array(t),Jp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function tb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function eb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function nb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function rb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;Qp.set(i),n.uniformMatrix2fv(this.addr,!1,Qp),dn(e,i)}}function sb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;jp.set(i),n.uniformMatrix3fv(this.addr,!1,jp),dn(e,i)}}function ob(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;$p.set(i),n.uniformMatrix4fv(this.addr,!1,$p),dn(e,i)}}function ab(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function hb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function ub(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function db(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function pb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function mb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Zp.compareFunction=Zu,s=Zp):s=fm,e.setTexture2D(t||s,r)}function gb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||pm,r)}function xb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||mm,r)}function bb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||dm,r)}function yb(n){switch(n){case 5126:return tb;case 35664:return eb;case 35665:return nb;case 35666:return ib;case 35674:return rb;case 35675:return sb;case 35676:return ob;case 5124:case 35670:return ab;case 35667:case 35671:return cb;case 35668:case 35672:return lb;case 35669:case 35673:return hb;case 5125:return ub;case 36294:return fb;case 36295:return db;case 36296:return pb;case 35678:case 36198:case 36298:case 36306:case 35682:return mb;case 35679:case 36299:case 36307:return gb;case 35680:case 36300:case 36308:case 36293:return xb;case 36289:case 36303:case 36311:case 36292:return bb}}function _b(n,t){n.uniform1fv(this.addr,t)}function vb(n,t){let e=na(t,this.size,2);n.uniform2fv(this.addr,e)}function Mb(n,t){let e=na(t,this.size,3);n.uniform3fv(this.addr,e)}function Sb(n,t){let e=na(t,this.size,4);n.uniform4fv(this.addr,e)}function wb(n,t){let e=na(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Tb(n,t){let e=na(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Eb(n,t){let e=na(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ab(n,t){n.uniform1iv(this.addr,t)}function Cb(n,t){n.uniform2iv(this.addr,t)}function Rb(n,t){n.uniform3iv(this.addr,t)}function Pb(n,t){n.uniform4iv(this.addr,t)}function Ib(n,t){n.uniform1uiv(this.addr,t)}function Lb(n,t){n.uniform2uiv(this.addr,t)}function Db(n,t){n.uniform3uiv(this.addr,t)}function Ub(n,t){n.uniform4uiv(this.addr,t)}function Nb(n,t,e){let i=this.cache,r=t.length,s=Kh(e,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||fm,s[o])}function zb(n,t,e){let i=this.cache,r=t.length,s=Kh(e,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||pm,s[o])}function Fb(n,t,e){let i=this.cache,r=t.length,s=Kh(e,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||mm,s[o])}function Ob(n,t,e){let i=this.cache,r=t.length,s=Kh(e,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||dm,s[o])}function kb(n){switch(n){case 5126:return _b;case 35664:return vb;case 35665:return Mb;case 35666:return Sb;case 35674:return wb;case 35675:return Tb;case 35676:return Eb;case 5124:case 35670:return Ab;case 35667:case 35671:return Cb;case 35668:case 35672:return Rb;case 35669:case 35673:return Pb;case 5125:return Ib;case 36294:return Lb;case 36295:return Db;case 36296:return Ub;case 35678:case 36198:case 36298:case 36306:case 35682:return Nb;case 35679:case 36299:case 36307:return zb;case 35680:case 36300:case 36308:case 36293:return Fb;case 36289:case 36303:case 36311:case 36292:return Ob}}var lf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=yb(e.type)}},hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kb(e.type)}},uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},cf=/(\w+)(\])?(\[|\.)?/g;function tm(n,t){n.seq.push(t),n.map[t.id]=t}function Bb(n,t,e){let i=n.name,r=i.length;for(cf.lastIndex=0;;){let s=cf.exec(i),o=cf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){tm(e,l===void 0?new lf(a,n,t):new hf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new uf(a),tm(e,f)),e=f}}}var ea=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Bb(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function em(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Vb=37297,Hb=0;function Gb(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var nm=new Zt;function Wb(n){he._getMatrix(nm,he.workingColorSpace,n);let t=`mat3( ${nm.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Ja:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function im(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Gb(n.getShaderSource(t),a)}else return s}function Xb(n,t){let e=Wb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qb(n,t){let e;switch(t){case bp:e="Linear";break;case yp:e="Reinhard";break;case _p:e="Cineon";break;case vp:e="ACESFilmic";break;case Sp:e="AgX";break;case wp:e="Neutral";break;case Mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qh=new O;function Yb(){he.getLuminanceCoefficients(qh);let n=qh.x.toFixed(4),t=qh.y.toFixed(4),e=qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vc).join(`
`)}function Kb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function vc(n){return n!==""}function rm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $b=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(n){return n.replace($b,Qb)}var jb=new Map;function Qb(n,t){let e=Qt[t];if(e===void 0){let i=jb.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ff(e)}var ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function om(n){return n.replace(ty,ey)}function ey(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function am(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ny(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===$d?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ir&&(t="SHADOWMAP_TYPE_VSM"),t}function iy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ks:case Js:t="ENVMAP_TYPE_CUBE";break;case mc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ry(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Js:t="ENVMAP_MODE_REFRACTION";break}return t}function sy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ou:t="ENVMAP_BLENDING_MULTIPLY";break;case gp:t="ENVMAP_BLENDING_MIX";break;case xp:t="ENVMAP_BLENDING_ADD";break}return t}function oy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ay(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ny(e),l=iy(e),h=ry(e),f=sy(e),u=oy(e),p=Zb(e),x=Kb(s),b=r.createProgram(),m,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(vc).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(vc).join(`
`),d.length>0&&(d+=`
`)):(m=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vc).join(`
`),d=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pr?"#define TONE_MAPPING":"",e.toneMapping!==Pr?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Pr?qb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Xb("linearToOutputTexel",e.outputColorSpace),Yb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vc).join(`
`)),o=ff(o),o=rm(o,e),o=sm(o,e),a=ff(a),a=rm(a,e),a=sm(a,e),o=om(o),a=om(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=g+m+o,S=g+d+a,T=em(r,r.VERTEX_SHADER,w),_=em(r,r.FRAGMENT_SHADER,S);r.attachShader(b,T),r.attachShader(b,_),e.index0AttributeName!==void 0?r.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function v(A){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(b)||"",D=r.getShaderInfoLog(T)||"",F=r.getShaderInfoLog(_)||"",B=P.trim(),N=D.trim(),G=F.trim(),U=!0,et=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,b,T,_);else{let lt=im(r,T,"vertex"),dt=im(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+lt+`
`+dt)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||G==="")&&(et=!1);et&&(A.diagnostics={runnable:U,programLog:B,vertexShader:{log:N,prefix:m},fragmentShader:{log:G,prefix:d}})}r.deleteShader(T),r.deleteShader(_),M=new ea(r,b),y=Jb(r,b)}let M;this.getUniforms=function(){return M===void 0&&v(this),M};let y;this.getAttributes=function(){return y===void 0&&v(this),y};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(b,Vb)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hb++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=_,this}var cy=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pf(t),e.set(t,i)),i}},pf=class{constructor(t){this.id=cy++,this.code=t,this.usedTimes=0}};function ly(n,t,e,i,r,s,o){let a=new ec,c=new df,l=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,E,A,P,D){let F=P.fog,B=D.geometry,N=y.isMeshStandardMaterial?P.environment:null,G=(y.isMeshStandardMaterial?e:t).get(y.envMap||N),U=G&&G.mapping===mc?G.image.height:null,et=x[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let lt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,dt=lt!==void 0?lt.length:0,Yt=0;B.morphAttributes.position!==void 0&&(Yt=1),B.morphAttributes.normal!==void 0&&(Yt=2),B.morphAttributes.color!==void 0&&(Yt=3);let qt,ge,le,Q;if(et){let me=cr[et];qt=me.vertexShader,ge=me.fragmentShader}else qt=y.vertexShader,ge=y.fragmentShader,c.update(y),le=c.getVertexShaderID(y),Q=c.getFragmentShaderID(y);let it=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),q=D.isInstancedMesh===!0,ut=D.isBatchedMesh===!0,Pt=!!y.map,Lt=!!y.matcap,L=!!G,fe=!!y.aoMap,kt=!!y.lightMap,Mt=!!y.bumpMap,gt=!!y.normalMap,oe=!!y.displacementMap,vt=!!y.emissiveMap,Vt=!!y.metalnessMap,ve=!!y.roughnessMap,ne=y.anisotropy>0,I=y.clearcoat>0,C=y.dispersion>0,W=y.iridescence>0,tt=y.sheen>0,rt=y.transmission>0,$=ne&&!!y.anisotropyMap,Nt=I&&!!y.clearcoatMap,ht=I&&!!y.clearcoatNormalMap,It=I&&!!y.clearcoatRoughnessMap,Dt=W&&!!y.iridescenceMap,at=W&&!!y.iridescenceThicknessMap,_t=tt&&!!y.sheenColorMap,Gt=tt&&!!y.sheenRoughnessMap,Ut=!!y.specularMap,xt=!!y.specularColorMap,$t=!!y.specularIntensityMap,z=rt&&!!y.transmissionMap,ct=rt&&!!y.thicknessMap,ft=!!y.gradientMap,wt=!!y.alphaMap,st=y.alphaTest>0,nt=!!y.alphaHash,Rt=!!y.extensions,Kt=Pr;y.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Kt=n.toneMapping);let Ce={shaderID:et,shaderType:y.type,shaderName:y.name,vertexShader:qt,fragmentShader:ge,defines:y.defines,customVertexShaderID:le,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:ut,batchingColor:ut&&D._colorsTexture!==null,instancing:q,instancingColor:q&&D.instanceColor!==null,instancingMorph:q&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Vs,alphaToCoverage:!!y.alphaToCoverage,map:Pt,matcap:Lt,envMap:L,envMapMode:L&&G.mapping,envMapCubeUVHeight:U,aoMap:fe,lightMap:kt,bumpMap:Mt,normalMap:gt,displacementMap:u&&oe,emissiveMap:vt,normalMapObjectSpace:gt&&y.normalMapType===Rp,normalMapTangentSpace:gt&&y.normalMapType===Cp,metalnessMap:Vt,roughnessMap:ve,anisotropy:ne,anisotropyMap:$,clearcoat:I,clearcoatMap:Nt,clearcoatNormalMap:ht,clearcoatRoughnessMap:It,dispersion:C,iridescence:W,iridescenceMap:Dt,iridescenceThicknessMap:at,sheen:tt,sheenColorMap:_t,sheenRoughnessMap:Gt,specularMap:Ut,specularColorMap:xt,specularIntensityMap:$t,transmission:rt,transmissionMap:z,thicknessMap:ct,gradientMap:ft,opaque:y.transparent===!1&&y.blending===Ar&&y.alphaToCoverage===!1,alphaMap:wt,alphaTest:st,alphaHash:nt,combine:y.combine,mapUv:Pt&&b(y.map.channel),aoMapUv:fe&&b(y.aoMap.channel),lightMapUv:kt&&b(y.lightMap.channel),bumpMapUv:Mt&&b(y.bumpMap.channel),normalMapUv:gt&&b(y.normalMap.channel),displacementMapUv:oe&&b(y.displacementMap.channel),emissiveMapUv:vt&&b(y.emissiveMap.channel),metalnessMapUv:Vt&&b(y.metalnessMap.channel),roughnessMapUv:ve&&b(y.roughnessMap.channel),anisotropyMapUv:$&&b(y.anisotropyMap.channel),clearcoatMapUv:Nt&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:ht&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:at&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&b(y.sheenRoughnessMap.channel),specularMapUv:Ut&&b(y.specularMap.channel),specularColorMapUv:xt&&b(y.specularColorMap.channel),specularIntensityMapUv:$t&&b(y.specularIntensityMap.channel),transmissionMapUv:z&&b(y.transmissionMap.channel),thicknessMapUv:ct&&b(y.thicknessMap.channel),alphaMapUv:wt&&b(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(gt||ne),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Pt||wt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:H,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Yt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:Pt&&y.map.isVideoTexture===!0&&he.getTransfer(y.map.colorSpace)===be,decodeVideoTextureEmissive:vt&&y.emissiveMap.isVideoTexture===!0&&he.getTransfer(y.emissiveMap.colorSpace)===be,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===rr,flipSided:y.side===Pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Rt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&y.extensions.multiDraw===!0||ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function d(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)E.push(A),E.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(g(E,y),w(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function g(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function w(y,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),y.push(a.mask)}function S(y){let E=x[y.type],A;if(E){let P=cr[E];A=Bp.clone(P.uniforms)}else A=y.uniforms;return A}function T(y,E){let A;for(let P=0,D=h.length;P<D;P++){let F=h[P];if(F.cacheKey===E){A=F,++A.usedTimes;break}}return A===void 0&&(A=new ay(n,E,y,s),h.push(A)),A}function _(y){if(--y.usedTimes===0){let E=h.indexOf(y);h[E]=h[h.length-1],h.pop(),y.destroy()}}function v(y){c.remove(y)}function M(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:T,releaseProgram:_,releaseShaderCache:v,programs:h,dispose:M}}function hy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function uy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function cm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lm(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,u,p,x,b,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:x,renderOrder:f.renderOrder,z:b,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=b,d.group=m),t++,d}function a(f,u,p,x,b,m){let d=o(f,u,p,x,b,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):e.push(d)}function c(f,u,p,x,b,m){let d=o(f,u,p,x,b,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||uy),i.length>1&&i.sort(u||cm),r.length>1&&r.sort(u||cm)}function h(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function fy(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new lm,n.set(i,[o])):r>=s.length?(o=new lm,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function dy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new pe};break;case"SpotLight":e={position:new O,direction:new O,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function py(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var my=0;function gy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function xy(n){let t=new dy,e=py(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let r=new O,s=new Ue,o=new Ue;function a(l){let h=0,f=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,x=0,b=0,m=0,d=0,g=0,w=0,S=0,T=0,_=0,v=0;l.sort(gy);for(let y=0,E=l.length;y<E;y++){let A=l[y],P=A.color,D=A.intensity,F=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*D,f+=P.g*D,u+=P.b*D;else if(A.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(A.sh.coefficients[N],D);v++}else if(A.isDirectionalLight){let N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,U=e.get(A);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=A.shadow.matrix,g++}i.directional[p]=N,p++}else if(A.isSpotLight){let N=t.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(P).multiplyScalar(D),N.distance=F,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,i.spot[b]=N;let G=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,G.updateMatrices(A),A.castShadow&&_++),i.spotLightMatrix[b]=G.matrix,A.castShadow){let U=e.get(A);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,i.spotShadow[b]=U,i.spotShadowMap[b]=B,S++}b++}else if(A.isRectAreaLight){let N=t.get(A);N.color.copy(P).multiplyScalar(D),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=N,m++}else if(A.isPointLight){let N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){let G=A.shadow,U=e.get(A);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,U.shadowCameraNear=G.camera.near,U.shadowCameraFar=G.camera.far,i.pointShadow[x]=U,i.pointShadowMap[x]=B,i.pointShadowMatrix[x]=A.shadow.matrix,w++}i.point[x]=N,x++}else if(A.isHemisphereLight){let N=t.get(A);N.skyColor.copy(A.color).multiplyScalar(D),N.groundColor.copy(A.groundColor).multiplyScalar(D),i.hemi[d]=N,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let M=i.hash;(M.directionalLength!==p||M.pointLength!==x||M.spotLength!==b||M.rectAreaLength!==m||M.hemiLength!==d||M.numDirectionalShadows!==g||M.numPointShadows!==w||M.numSpotShadows!==S||M.numSpotMaps!==T||M.numLightProbes!==v)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=m,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+T-_,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=v,M.directionalLength=p,M.pointLength=x,M.spotLength=b,M.rectAreaLength=m,M.hemiLength=d,M.numDirectionalShadows=g,M.numPointShadows=w,M.numSpotShadows=S,M.numSpotMaps=T,M.numLightProbes=v,i.version=my++)}function c(l,h){let f=0,u=0,p=0,x=0,b=0,m=h.matrixWorldInverse;for(let d=0,g=l.length;d<g;d++){let w=l[d];if(w.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(w.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let S=i.point[u];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){let S=i.hemi[b];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(m),b++}}}return{setup:a,setupView:c,state:i}}function hm(n){let t=new xy(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function by(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new hm(n),t.set(r,[a])):s>=o.length?(a=new hm(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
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
}`;function vy(n,t,e){let i=new ac,r=new ae,s=new ae,o=new Ye,a=new Vl({depthPacking:Ap}),c=new Hl,l={},h=e.maxTextureSize,f={[Er]:Pn,[Pn]:Er,[rr]:rr},u=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:yy,fragmentShader:_y}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new He;x.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new un(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let d=this.type;this.render=function(_,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let y=n.getRenderTarget(),E=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Rr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=d!==ir&&this.type===ir,F=d===ir&&this.type!==ir;for(let B=0,N=_.length;B<N;B++){let G=_[B],U=G.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let et=U.getFrameExtents();if(r.multiply(et),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/et.x),r.x=s.x*et.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/et.y),r.y=s.y*et.y,U.mapSize.y=s.y)),U.map===null||D===!0||F===!0){let dt=this.type!==ir?{minFilter:Jn,magFilter:Jn}:{};U.map!==null&&U.map.dispose(),U.map=new wi(r.x,r.y,dt),U.map.texture.name=G.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let lt=U.getViewportCount();for(let dt=0;dt<lt;dt++){let Yt=U.getViewport(dt);o.set(s.x*Yt.x,s.y*Yt.y,s.x*Yt.z,s.y*Yt.w),P.viewport(o),U.updateMatrices(G,dt),i=U.getFrustum(),S(v,M,U.camera,G,this.type)}U.isPointLightShadow!==!0&&this.type===ir&&g(U,M),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(y,E,A)};function g(_,v){let M=t.update(b);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new wi(r.x,r.y)),u.uniforms.shadow_pass.value=_.map.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(v,null,M,u,b,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(v,null,M,p,b,null)}function w(_,v,M,y){let E=null,A=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)E=A;else if(E=M.isPointLight===!0?c:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=E.uuid,D=v.uuid,F=l[P];F===void 0&&(F={},l[P]=F);let B=F[D];B===void 0&&(B=E.clone(),F[D]=B,v.addEventListener("dispose",T)),E=B}if(E.visible=v.visible,E.wireframe=v.wireframe,y===ir?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:f[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=n.properties.get(E);P.light=M}return E}function S(_,v,M,y,E){if(_.visible===!1)return;if(_.layers.test(v.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===ir)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let D=t.update(_),F=_.material;if(Array.isArray(F)){let B=D.groups;for(let N=0,G=B.length;N<G;N++){let U=B[N],et=F[U.materialIndex];if(et&&et.visible){let lt=w(_,et,y,E);_.onBeforeShadow(n,_,v,M,D,lt,U),n.renderBufferDirect(M,null,D,lt,_,U),_.onAfterShadow(n,_,v,M,D,lt,U)}}}else if(F.visible){let B=w(_,F,y,E);_.onBeforeShadow(n,_,v,M,D,B,null),n.renderBufferDirect(M,null,D,B,_,null),_.onAfterShadow(n,_,v,M,D,B,null)}}let P=_.children;for(let D=0,F=P.length;D<F;D++)S(P[D],v,M,y,E)}function T(_){_.target.removeEventListener("dispose",T);for(let M in l){let y=l[M],E=_.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}var My={[th]:eh,[nh]:sh,[ih]:oh,[Bs]:rh,[eh]:th,[sh]:nh,[oh]:ih,[rh]:Bs};function Sy(n,t){function e(){let z=!1,ct=new Ye,ft=null,wt=new Ye(0,0,0,0);return{setMask:function(st){ft!==st&&!z&&(n.colorMask(st,st,st,st),ft=st)},setLocked:function(st){z=st},setClear:function(st,nt,Rt,Kt,Ce){Ce===!0&&(st*=Kt,nt*=Kt,Rt*=Kt),ct.set(st,nt,Rt,Kt),wt.equals(ct)===!1&&(n.clearColor(st,nt,Rt,Kt),wt.copy(ct))},reset:function(){z=!1,ft=null,wt.set(-1,0,0,0)}}}function i(){let z=!1,ct=!1,ft=null,wt=null,st=null;return{setReversed:function(nt){if(ct!==nt){let Rt=t.get("EXT_clip_control");nt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ct=nt;let Kt=st;st=null,this.setClear(Kt)}},getReversed:function(){return ct},setTest:function(nt){nt?it(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(nt){ft!==nt&&!z&&(n.depthMask(nt),ft=nt)},setFunc:function(nt){if(ct&&(nt=My[nt]),wt!==nt){switch(nt){case th:n.depthFunc(n.NEVER);break;case eh:n.depthFunc(n.ALWAYS);break;case nh:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case ih:n.depthFunc(n.EQUAL);break;case rh:n.depthFunc(n.GEQUAL);break;case sh:n.depthFunc(n.GREATER);break;case oh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=nt}},setLocked:function(nt){z=nt},setClear:function(nt){st!==nt&&(ct&&(nt=1-nt),n.clearDepth(nt),st=nt)},reset:function(){z=!1,ft=null,wt=null,st=null,ct=!1}}}function r(){let z=!1,ct=null,ft=null,wt=null,st=null,nt=null,Rt=null,Kt=null,Ce=null;return{setTest:function(me){z||(me?it(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(me){ct!==me&&!z&&(n.stencilMask(me),ct=me)},setFunc:function(me,pr,Yi){(ft!==me||wt!==pr||st!==Yi)&&(n.stencilFunc(me,pr,Yi),ft=me,wt=pr,st=Yi)},setOp:function(me,pr,Yi){(nt!==me||Rt!==pr||Kt!==Yi)&&(n.stencilOp(me,pr,Yi),nt=me,Rt=pr,Kt=Yi)},setLocked:function(me){z=me},setClear:function(me){Ce!==me&&(n.clearStencil(me),Ce=me)},reset:function(){z=!1,ct=null,ft=null,wt=null,st=null,nt=null,Rt=null,Kt=null,Ce=null}}}let s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,p=[],x=null,b=!1,m=null,d=null,g=null,w=null,S=null,T=null,_=null,v=new pe(0,0,0),M=0,y=!1,E=null,A=null,P=null,D=null,F=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=G>=1):U.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=G>=2);let et=null,lt={},dt=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),qt=new Ye().fromArray(dt),ge=new Ye().fromArray(Yt);function le(z,ct,ft,wt){let st=new Uint8Array(4),nt=n.createTexture();n.bindTexture(z,nt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<ft;Rt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(ct+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return nt}let Q={};Q[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(n.DEPTH_TEST),o.setFunc(Bs),Mt(!1),gt(Uu),it(n.CULL_FACE),fe(Rr);function it(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function H(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function q(z,ct){return f[z]!==ct?(n.bindFramebuffer(z,ct),f[z]=ct,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ct),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function ut(z,ct){let ft=p,wt=!1;if(z){ft=u.get(ct),ft===void 0&&(ft=[],u.set(ct,ft));let st=z.textures;if(ft.length!==st.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,Rt=st.length;nt<Rt;nt++)ft[nt]=n.COLOR_ATTACHMENT0+nt;ft.length=st.length,wt=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,wt=!0);wt&&n.drawBuffers(ft)}function Pt(z){return x!==z?(n.useProgram(z),x=z,!0):!1}let Lt={[rs]:n.FUNC_ADD,[Qd]:n.FUNC_SUBTRACT,[tp]:n.FUNC_REVERSE_SUBTRACT};Lt[ep]=n.MIN,Lt[np]=n.MAX;let L={[ip]:n.ZERO,[rp]:n.ONE,[sp]:n.SRC_COLOR,[Tl]:n.SRC_ALPHA,[up]:n.SRC_ALPHA_SATURATE,[lp]:n.DST_COLOR,[ap]:n.DST_ALPHA,[op]:n.ONE_MINUS_SRC_COLOR,[El]:n.ONE_MINUS_SRC_ALPHA,[hp]:n.ONE_MINUS_DST_COLOR,[cp]:n.ONE_MINUS_DST_ALPHA,[fp]:n.CONSTANT_COLOR,[dp]:n.ONE_MINUS_CONSTANT_COLOR,[pp]:n.CONSTANT_ALPHA,[mp]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(z,ct,ft,wt,st,nt,Rt,Kt,Ce,me){if(z===Rr){b===!0&&(H(n.BLEND),b=!1);return}if(b===!1&&(it(n.BLEND),b=!0),z!==jd){if(z!==m||me!==y){if((d!==rs||S!==rs)&&(n.blendEquation(n.FUNC_ADD),d=rs,S=rs),me)switch(z){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zs:n.blendFunc(n.ONE,n.ONE);break;case zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}g=null,w=null,T=null,_=null,v.set(0,0,0),M=0,m=z,y=me}return}st=st||ct,nt=nt||ft,Rt=Rt||wt,(ct!==d||st!==S)&&(n.blendEquationSeparate(Lt[ct],Lt[st]),d=ct,S=st),(ft!==g||wt!==w||nt!==T||Rt!==_)&&(n.blendFuncSeparate(L[ft],L[wt],L[nt],L[Rt]),g=ft,w=wt,T=nt,_=Rt),(Kt.equals(v)===!1||Ce!==M)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Ce),v.copy(Kt),M=Ce),m=z,y=!1}function kt(z,ct){z.side===rr?H(n.CULL_FACE):it(n.CULL_FACE);let ft=z.side===Pn;ct&&(ft=!ft),Mt(ft),z.blending===Ar&&z.transparent===!1?fe(Rr):fe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let wt=z.stencilWrite;a.setTest(wt),wt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),vt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(z){E!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),E=z)}function gt(z){z!==Kd?(it(n.CULL_FACE),z!==A&&(z===Uu?n.cullFace(n.BACK):z===Jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),A=z}function oe(z){z!==P&&(N&&n.lineWidth(z),P=z)}function vt(z,ct,ft){z?(it(n.POLYGON_OFFSET_FILL),(D!==ct||F!==ft)&&(n.polygonOffset(ct,ft),D=ct,F=ft)):H(n.POLYGON_OFFSET_FILL)}function Vt(z){z?it(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function ve(z){z===void 0&&(z=n.TEXTURE0+B-1),et!==z&&(n.activeTexture(z),et=z)}function ne(z,ct,ft){ft===void 0&&(et===null?ft=n.TEXTURE0+B-1:ft=et);let wt=lt[ft];wt===void 0&&(wt={type:void 0,texture:void 0},lt[ft]=wt),(wt.type!==z||wt.texture!==ct)&&(et!==ft&&(n.activeTexture(ft),et=ft),n.bindTexture(z,ct||Q[z]),wt.type=z,wt.texture=ct)}function I(){let z=lt[et];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(z){qt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),qt.copy(z))}function Gt(z){ge.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ge.copy(z))}function Ut(z,ct){let ft=l.get(ct);ft===void 0&&(ft=new WeakMap,l.set(ct,ft));let wt=ft.get(z);wt===void 0&&(wt=n.getUniformBlockIndex(ct,z.name),ft.set(z,wt))}function xt(z,ct){let wt=l.get(ct).get(z);c.get(ct)!==wt&&(n.uniformBlockBinding(ct,wt,z.__bindingPointIndex),c.set(ct,wt))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},et=null,lt={},f={},u=new WeakMap,p=[],x=null,b=!1,m=null,d=null,g=null,w=null,S=null,T=null,_=null,v=new pe(0,0,0),M=0,y=!1,E=null,A=null,P=null,D=null,F=null,qt.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:it,disable:H,bindFramebuffer:q,drawBuffers:ut,useProgram:Pt,setBlending:fe,setMaterial:kt,setFlipSided:Mt,setCullFace:gt,setLineWidth:oe,setPolygonOffset:vt,setScissorTest:Vt,activeTexture:ve,bindTexture:ne,unbindTexture:I,compressedTexImage2D:C,compressedTexImage3D:W,texImage2D:Dt,texImage3D:at,updateUBOMapping:Ut,uniformBlockBinding:xt,texStorage2D:ht,texStorage3D:It,texSubImage2D:tt,texSubImage3D:rt,compressedTexSubImage2D:$,compressedTexSubImage3D:Nt,scissor:_t,viewport:Gt,reset:$t}}function wy(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,C){return p?new OffscreenCanvas(I,C):ja("canvas")}function b(I,C,W){let tt=1,rt=ne(I);if((rt.width>W||rt.height>W)&&(tt=W/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(tt*rt.width),Nt=Math.floor(tt*rt.height);f===void 0&&(f=x($,Nt));let ht=C?x($,Nt):f;return ht.width=$,ht.height=Nt,ht.getContext("2d").drawImage(I,0,0,$,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+$+"x"+Nt+")."),ht}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){n.generateMipmap(I)}function g(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(I,C,W,tt,rt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=C;if(C===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8)),C===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),C===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8)),C===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),C===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),C===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),C===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),C===n.RGBA){let Nt=rt?Ja:he.getTransfer(tt);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=Nt===be?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function S(I,C){let W;return I?C===null||C===fs||C===$o?W=n.DEPTH24_STENCIL8:C===ar?W=n.DEPTH32F_STENCIL8:C===Ko&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===fs||C===$o?W=n.DEPTH_COMPONENT24:C===ar?W=n.DEPTH_COMPONENT32F:C===Ko&&(W=n.DEPTH_COMPONENT16),W}function T(I,C){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Jn&&I.minFilter!==ci?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function _(I){let C=I.target;C.removeEventListener("dispose",_),M(C),C.isVideoTexture&&h.delete(C)}function v(I){let C=I.target;C.removeEventListener("dispose",v),E(C)}function M(I){let C=i.get(I);if(C.__webglInit===void 0)return;let W=I.source,tt=u.get(W);if(tt){let rt=tt[C.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&y(I),Object.keys(tt).length===0&&u.delete(W)}i.remove(I)}function y(I){let C=i.get(I);n.deleteTexture(C.__webglTexture);let W=I.source,tt=u.get(W);delete tt[C.__cacheKey],o.memory.textures--}function E(I){let C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let rt=0;rt<C.__webglFramebuffer[tt].length;rt++)n.deleteFramebuffer(C.__webglFramebuffer[tt][rt]);else n.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)n.deleteFramebuffer(C.__webglFramebuffer[tt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let W=I.textures;for(let tt=0,rt=W.length;tt<rt;tt++){let $=i.get(W[tt]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(W[tt])}i.remove(I)}let A=0;function P(){A=0}function D(){let I=A;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),A+=1,I}function F(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function B(I,C){let W=i.get(I);if(I.isVideoTexture&&Vt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(W,I,C);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+C)}function N(I,C){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Q(W,I,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+C)}function G(I,C){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Q(W,I,C);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+C)}function U(I,C){let W=i.get(I);if(I.version>0&&W.__version!==I.version){it(W,I,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+C)}let et={[Ho]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[Al]:n.MIRRORED_REPEAT},lt={[Jn]:n.NEAREST,[Tp]:n.NEAREST_MIPMAP_NEAREST,[gc]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[lh]:n.LINEAR_MIPMAP_NEAREST,[sr]:n.LINEAR_MIPMAP_LINEAR},dt={[Pp]:n.NEVER,[zp]:n.ALWAYS,[Ip]:n.LESS,[Zu]:n.LEQUAL,[Lp]:n.EQUAL,[Np]:n.GEQUAL,[Dp]:n.GREATER,[Up]:n.NOTEQUAL};function Yt(I,C){if(C.type===ar&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===ci||C.magFilter===lh||C.magFilter===gc||C.magFilter===sr||C.minFilter===ci||C.minFilter===lh||C.minFilter===gc||C.minFilter===sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,et[C.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,et[C.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,et[C.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,lt[C.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,lt[C.minFilter]),C.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,dt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Jn||C.minFilter!==gc&&C.minFilter!==sr||C.type===ar&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function qt(I,C){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",_));let tt=C.source,rt=u.get(tt);rt===void 0&&(rt={},u.set(tt,rt));let $=F(C);if($!==I.__cacheKey){rt[$]===void 0&&(rt[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),rt[$].usedTimes++;let Nt=rt[I.__cacheKey];Nt!==void 0&&(rt[I.__cacheKey].usedTimes--,Nt.usedTimes===0&&y(C)),I.__cacheKey=$,I.__webglTexture=rt[$].texture}return W}function ge(I,C,W){return Math.floor(Math.floor(I/W)/C)}function le(I,C,W,tt){let $=I.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,W,tt,C.data);else{$.sort((at,_t)=>at.start-_t.start);let Nt=0;for(let at=1;at<$.length;at++){let _t=$[Nt],Gt=$[at],Ut=_t.start+_t.count,xt=ge(Gt.start,C.width,4),$t=ge(_t.start,C.width,4);Gt.start<=Ut+1&&xt===$t&&ge(Gt.start+Gt.count-1,C.width,4)===xt?_t.count=Math.max(_t.count,Gt.start+Gt.count-_t.start):(++Nt,$[Nt]=Gt)}$.length=Nt+1;let ht=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let at=0,_t=$.length;at<_t;at++){let Gt=$[at],Ut=Math.floor(Gt.start/4),xt=Math.ceil(Gt.count/4),$t=Ut%C.width,z=Math.floor(Ut/C.width),ct=xt,ft=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,$t,z,ct,ft,W,tt,C.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function Q(I,C,W){let tt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(tt=n.TEXTURE_3D);let rt=qt(I,C),$=C.source;e.bindTexture(tt,I.__webglTexture,n.TEXTURE0+W);let Nt=i.get($);if($.version!==Nt.__version||rt===!0){e.activeTexture(n.TEXTURE0+W);let ht=he.getPrimaries(he.workingColorSpace),It=C.colorSpace===Ir?null:he.getPrimaries(C.colorSpace),Dt=C.colorSpace===Ir||ht===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let at=b(C.image,!1,r.maxTextureSize);at=ve(C,at);let _t=s.convert(C.format,C.colorSpace),Gt=s.convert(C.type),Ut=w(C.internalFormat,_t,Gt,C.colorSpace,C.isVideoTexture);Yt(tt,C);let xt,$t=C.mipmaps,z=C.isVideoTexture!==!0,ct=Nt.__version===void 0||rt===!0,ft=$.dataReady,wt=T(C,at);if(C.isDepthTexture)Ut=S(C.format===jo,C.type),ct&&(z?e.texStorage2D(n.TEXTURE_2D,1,Ut,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Ut,at.width,at.height,0,_t,Gt,null));else if(C.isDataTexture)if($t.length>0){z&&ct&&e.texStorage2D(n.TEXTURE_2D,wt,Ut,$t[0].width,$t[0].height);for(let st=0,nt=$t.length;st<nt;st++)xt=$t[st],z?ft&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,xt.width,xt.height,_t,Gt,xt.data):e.texImage2D(n.TEXTURE_2D,st,Ut,xt.width,xt.height,0,_t,Gt,xt.data);C.generateMipmaps=!1}else z?(ct&&e.texStorage2D(n.TEXTURE_2D,wt,Ut,at.width,at.height),ft&&le(C,at,_t,Gt)):e.texImage2D(n.TEXTURE_2D,0,Ut,at.width,at.height,0,_t,Gt,at.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){z&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Ut,$t[0].width,$t[0].height,at.depth);for(let st=0,nt=$t.length;st<nt;st++)if(xt=$t[st],C.format!==Ei)if(_t!==null)if(z){if(ft)if(C.layerUpdates.size>0){let Rt=ef(xt.width,xt.height,C.format,C.type);for(let Kt of C.layerUpdates){let Ce=xt.data.subarray(Kt*Rt/xt.data.BYTES_PER_ELEMENT,(Kt+1)*Rt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Kt,xt.width,xt.height,1,_t,Ce)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,xt.width,xt.height,at.depth,_t,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,Ut,xt.width,xt.height,at.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,xt.width,xt.height,at.depth,_t,Gt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,Ut,xt.width,xt.height,at.depth,0,_t,Gt,xt.data)}else{z&&ct&&e.texStorage2D(n.TEXTURE_2D,wt,Ut,$t[0].width,$t[0].height);for(let st=0,nt=$t.length;st<nt;st++)xt=$t[st],C.format!==Ei?_t!==null?z?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,Ut,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ft&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,xt.width,xt.height,_t,Gt,xt.data):e.texImage2D(n.TEXTURE_2D,st,Ut,xt.width,xt.height,0,_t,Gt,xt.data)}else if(C.isDataArrayTexture)if(z){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Ut,at.width,at.height,at.depth),ft)if(C.layerUpdates.size>0){let st=ef(at.width,at.height,C.format,C.type);for(let nt of C.layerUpdates){let Rt=at.data.subarray(nt*st/at.data.BYTES_PER_ELEMENT,(nt+1)*st/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,at.width,at.height,1,_t,Gt,Rt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,_t,Gt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,at.width,at.height,at.depth,0,_t,Gt,at.data);else if(C.isData3DTexture)z?(ct&&e.texStorage3D(n.TEXTURE_3D,wt,Ut,at.width,at.height,at.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,_t,Gt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,at.width,at.height,at.depth,0,_t,Gt,at.data);else if(C.isFramebufferTexture){if(ct)if(z)e.texStorage2D(n.TEXTURE_2D,wt,Ut,at.width,at.height);else{let st=at.width,nt=at.height;for(let Rt=0;Rt<wt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,Ut,st,nt,0,_t,Gt,null),st>>=1,nt>>=1}}else if($t.length>0){if(z&&ct){let st=ne($t[0]);e.texStorage2D(n.TEXTURE_2D,wt,Ut,st.width,st.height)}for(let st=0,nt=$t.length;st<nt;st++)xt=$t[st],z?ft&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,_t,Gt,xt):e.texImage2D(n.TEXTURE_2D,st,Ut,_t,Gt,xt);C.generateMipmaps=!1}else if(z){if(ct){let st=ne(at);e.texStorage2D(n.TEXTURE_2D,wt,Ut,st.width,st.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Gt,at)}else e.texImage2D(n.TEXTURE_2D,0,Ut,_t,Gt,at);m(C)&&d(tt),Nt.__version=$.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function it(I,C,W){if(C.image.length!==6)return;let tt=qt(I,C),rt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);let $=i.get(rt);if(rt.version!==$.__version||tt===!0){e.activeTexture(n.TEXTURE0+W);let Nt=he.getPrimaries(he.workingColorSpace),ht=C.colorSpace===Ir?null:he.getPrimaries(C.colorSpace),It=C.colorSpace===Ir||Nt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Dt=C.isCompressedTexture||C.image[0].isCompressedTexture,at=C.image[0]&&C.image[0].isDataTexture,_t=[];for(let nt=0;nt<6;nt++)!Dt&&!at?_t[nt]=b(C.image[nt],!0,r.maxCubemapSize):_t[nt]=at?C.image[nt].image:C.image[nt],_t[nt]=ve(C,_t[nt]);let Gt=_t[0],Ut=s.convert(C.format,C.colorSpace),xt=s.convert(C.type),$t=w(C.internalFormat,Ut,xt,C.colorSpace),z=C.isVideoTexture!==!0,ct=$.__version===void 0||tt===!0,ft=rt.dataReady,wt=T(C,Gt);Yt(n.TEXTURE_CUBE_MAP,C);let st;if(Dt){z&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,$t,Gt.width,Gt.height);for(let nt=0;nt<6;nt++){st=_t[nt].mipmaps;for(let Rt=0;Rt<st.length;Rt++){let Kt=st[Rt];C.format!==Ei?Ut!==null?z?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt,0,0,Kt.width,Kt.height,Ut,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt,$t,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt,0,0,Kt.width,Kt.height,Ut,xt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt,$t,Kt.width,Kt.height,0,Ut,xt,Kt.data)}}}else{if(st=C.mipmaps,z&&ct){st.length>0&&wt++;let nt=ne(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,$t,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(at){z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,_t[nt].width,_t[nt].height,Ut,xt,_t[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,$t,_t[nt].width,_t[nt].height,0,Ut,xt,_t[nt].data);for(let Rt=0;Rt<st.length;Rt++){let Ce=st[Rt].image[nt].image;z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt+1,0,0,Ce.width,Ce.height,Ut,xt,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt+1,$t,Ce.width,Ce.height,0,Ut,xt,Ce.data)}}else{z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ut,xt,_t[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,$t,Ut,xt,_t[nt]);for(let Rt=0;Rt<st.length;Rt++){let Kt=st[Rt];z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt+1,0,0,Ut,xt,Kt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt+1,$t,Ut,xt,Kt.image[nt])}}}m(C)&&d(n.TEXTURE_CUBE_MAP),$.__version=rt.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function H(I,C,W,tt,rt,$){let Nt=s.convert(W.format,W.colorSpace),ht=s.convert(W.type),It=w(W.internalFormat,Nt,ht,W.colorSpace),Dt=i.get(C),at=i.get(W);if(at.__renderTarget=C,!Dt.__hasExternalTextures){let _t=Math.max(1,C.width>>$),Gt=Math.max(1,C.height>>$);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,$,It,_t,Gt,C.depth,0,Nt,ht,null):e.texImage2D(rt,$,It,_t,Gt,0,Nt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),vt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,rt,at.__webglTexture,0,oe(C)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,rt,at.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function q(I,C,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),C.depthBuffer){let tt=C.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,$=S(C.stencilBuffer,rt),Nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=oe(C);vt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,$,C.width,C.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,$,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,$,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,I)}else{let tt=C.textures;for(let rt=0;rt<tt.length;rt++){let $=tt[rt],Nt=s.convert($.format,$.colorSpace),ht=s.convert($.type),It=w($.internalFormat,Nt,ht,$.colorSpace),Dt=oe(C);W&&vt(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,It,C.width,C.height):vt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,It,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,It,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ut(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(C.depthTexture);tt.__renderTarget=C,(!tt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),B(C.depthTexture,0);let rt=tt.__webglTexture,$=oe(C);if(C.depthTexture.format===Go)vt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(C.depthTexture.format===jo)vt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Pt(I){let C=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),tt){let rt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),C.__depthDisposeCallback=rt}C.__boundDepthTexture=tt}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let tt=I.texture.mipmaps;tt&&tt.length>0?ut(C.__webglFramebuffer[0],I):ut(C.__webglFramebuffer,I)}else if(W){C.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[tt]),C.__webglDepthbuffer[tt]===void 0)C.__webglDepthbuffer[tt]=n.createRenderbuffer(),q(C.__webglDepthbuffer[tt],I,!1);else{let rt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,$)}}else{let tt=I.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),q(C.__webglDepthbuffer,I,!1);else{let rt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(I,C,W){let tt=i.get(I);C!==void 0&&H(tt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Pt(I)}function L(I){let C=I.texture,W=i.get(I),tt=i.get(C);I.addEventListener("dispose",v);let rt=I.textures,$=I.isWebGLCubeRenderTarget===!0,Nt=rt.length>1;if(Nt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=C.version,o.memory.textures++),$){W.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[ht]=[];for(let It=0;It<C.mipmaps.length;It++)W.__webglFramebuffer[ht][It]=n.createFramebuffer()}else W.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let ht=0;ht<C.mipmaps.length;ht++)W.__webglFramebuffer[ht]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let ht=0,It=rt.length;ht<It;ht++){let Dt=i.get(rt[ht]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&vt(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ht=0;ht<rt.length;ht++){let It=rt[ht];W.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ht]);let Dt=s.convert(It.format,It.colorSpace),at=s.convert(It.type),_t=w(It.internalFormat,Dt,at,It.colorSpace,I.isXRRenderTarget===!0),Gt=oe(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,_t,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,W.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),q(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,C);for(let ht=0;ht<6;ht++)if(C.mipmaps&&C.mipmaps.length>0)for(let It=0;It<C.mipmaps.length;It++)H(W.__webglFramebuffer[ht][It],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,It);else H(W.__webglFramebuffer[ht],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(C)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let ht=0,It=rt.length;ht<It;ht++){let Dt=rt[ht],at=i.get(Dt),_t=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_t=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,at.__webglTexture),Yt(_t,Dt),H(W.__webglFramebuffer,I,Dt,n.COLOR_ATTACHMENT0+ht,_t,0),m(Dt)&&d(_t)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,tt.__webglTexture),Yt(ht,C),C.mipmaps&&C.mipmaps.length>0)for(let It=0;It<C.mipmaps.length;It++)H(W.__webglFramebuffer[It],I,C,n.COLOR_ATTACHMENT0,ht,It);else H(W.__webglFramebuffer,I,C,n.COLOR_ATTACHMENT0,ht,0);m(C)&&d(ht),e.unbindTexture()}I.depthBuffer&&Pt(I)}function fe(I){let C=I.textures;for(let W=0,tt=C.length;W<tt;W++){let rt=C[W];if(m(rt)){let $=g(I),Nt=i.get(rt).__webglTexture;e.bindTexture($,Nt),d($),e.unbindTexture()}}}let kt=[],Mt=[];function gt(I){if(I.samples>0){if(vt(I)===!1){let C=I.textures,W=I.width,tt=I.height,rt=n.COLOR_BUFFER_BIT,$=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(I),ht=C.length>1;if(ht)for(let Dt=0;Dt<C.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let It=I.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<C.length;Dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let at=i.get(C[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,W,tt,0,0,W,tt,rt,n.NEAREST),c===!0&&(kt.length=0,Mt.length=0,kt.push(n.COLOR_ATTACHMENT0+Dt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(kt.push($),Mt.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Mt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Dt=0;Dt<C.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let at=i.get(C[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let C=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function oe(I){return Math.min(r.maxSamples,I.samples)}function vt(I){let C=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Vt(I){let C=o.render.frame;h.get(I)!==C&&(h.set(I,C),I.update())}function ve(I,C){let W=I.colorSpace,tt=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Vs&&W!==Ir&&(he.getTransfer(W)===be?(tt!==Ei||rt!==or)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function ne(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=G,this.setTextureCube=U,this.rebindTextures=Lt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=H,this.useMultisampledRTT=vt}function Ty(n,t){function e(i,r=Ir){let s,o=he.getTransfer(r);if(i===or)return n.UNSIGNED_BYTE;if(i===uh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bu)return n.BYTE;if(i===Vu)return n.SHORT;if(i===Ko)return n.UNSIGNED_SHORT;if(i===hh)return n.INT;if(i===fs)return n.UNSIGNED_INT;if(i===ar)return n.FLOAT;if(i===Jo)return n.HALF_FLOAT;if(i===Wu)return n.ALPHA;if(i===Xu)return n.RGB;if(i===Ei)return n.RGBA;if(i===Go)return n.DEPTH_COMPONENT;if(i===jo)return n.DEPTH_STENCIL;if(i===qu)return n.RED;if(i===dh)return n.RED_INTEGER;if(i===Yu)return n.RG;if(i===ph)return n.RG_INTEGER;if(i===mh)return n.RGBA_INTEGER;if(i===xc||i===bc||i===yc||i===_c)if(o===be)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_c)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_c)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gh||i===xh||i===bh||i===yh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===gh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_h||i===vh||i===Mh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===_h||i===vh)return o===be?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Mh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sh||i===wh||i===Th||i===Eh||i===Ah||i===Ch||i===Rh||i===Ph||i===Ih||i===Lh||i===Dh||i===Uh||i===Nh||i===zh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Th)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ah)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ch)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ph)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ih)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fh||i===Oh||i===kh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Fh)return o===be?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bh||i===Vh||i===Hh||i===Gh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Bh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Vh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$o?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new lc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ye({vertexShader:Ey,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new un(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gf=class extends Cr{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,x=null,b=typeof XRWebGLBinding<"u",m=new mf,d={},g=e.getContextAttributes(),w=null,S=null,T=[],_=[],v=new ae,M=null,y=new hn;y.viewport=new Ye;let E=new hn;E.viewport=new Ye;let A=[y,E],P=new Ql,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let it=T[Q];return it===void 0&&(it=new qo,T[Q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Q){let it=T[Q];return it===void 0&&(it=new qo,T[Q]=it),it.getGripSpace()},this.getHand=function(Q){let it=T[Q];return it===void 0&&(it=new qo,T[Q]=it),it.getHandSpace()};function B(Q){let it=_.indexOf(Q.inputSource);if(it===-1)return;let H=T[it];H!==void 0&&(H.update(Q.inputSource,Q.frame,l||o),H.dispatchEvent({type:Q.type,data:Q.inputSource}))}function N(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",G);for(let Q=0;Q<T.length;Q++){let it=_[Q];it!==null&&(_[Q]=null,T[Q].disconnect(it))}D=null,F=null,m.reset();for(let Q in d)delete d[Q];t.setRenderTarget(w),p=null,u=null,f=null,r=null,S=null,le.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",N),r.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,q=null,ut=null;g.depth&&(ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=g.stencil?jo:Go,q=g.stencil?$o:fs);let Pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Pt),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new wi(u.textureWidth,u.textureHeight,{format:Ei,type:or,depthTexture:new cc(u.textureWidth,u.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let H={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,H),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wi(p.framebufferWidth,p.framebufferHeight,{format:Ei,type:or,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(Q){for(let it=0;it<Q.removed.length;it++){let H=Q.removed[it],q=_.indexOf(H);q>=0&&(_[q]=null,T[q].disconnect(H))}for(let it=0;it<Q.added.length;it++){let H=Q.added[it],q=_.indexOf(H);if(q===-1){for(let Pt=0;Pt<T.length;Pt++)if(Pt>=_.length){_.push(H),q=Pt;break}else if(_[Pt]===null){_[Pt]=H,q=Pt;break}if(q===-1)break}let ut=T[q];ut&&ut.connect(H)}}let U=new O,et=new O;function lt(Q,it,H){U.setFromMatrixPosition(it.matrixWorld),et.setFromMatrixPosition(H.matrixWorld);let q=U.distanceTo(et),ut=it.projectionMatrix.elements,Pt=H.projectionMatrix.elements,Lt=ut[14]/(ut[10]-1),L=ut[14]/(ut[10]+1),fe=(ut[9]+1)/ut[5],kt=(ut[9]-1)/ut[5],Mt=(ut[8]-1)/ut[0],gt=(Pt[8]+1)/Pt[0],oe=Lt*Mt,vt=Lt*gt,Vt=q/(-Mt+gt),ve=Vt*-Mt;if(it.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ve),Q.translateZ(Vt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ut[10]===-1)Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let ne=Lt+Vt,I=L+Vt,C=oe-ve,W=vt+(q-ve),tt=fe*L/I*ne,rt=kt*L/I*ne;Q.projectionMatrix.makePerspective(C,W,tt,rt,ne,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function dt(Q,it){it===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(it.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let it=Q.near,H=Q.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(H=m.depthFar)),P.near=E.near=y.near=it,P.far=E.far=y.far=H,(D!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,F=P.far),P.layers.mask=Q.layers.mask|6,y.layers.mask=P.layers.mask&3,E.layers.mask=P.layers.mask&5;let q=Q.parent,ut=P.cameras;dt(P,q);for(let Pt=0;Pt<ut.length;Pt++)dt(ut[Pt],q);ut.length===2?lt(P,y,E):P.projectionMatrix.copy(y.projectionMatrix),Yt(Q,P,q)};function Yt(Q,it,H){H===null?Q.matrix.copy(it.matrixWorld):(Q.matrix.copy(H.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(it.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Pl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Q){return d[Q]};let qt=null;function ge(Q,it){if(h=it.getViewerPose(l||o),x=it,h!==null){let H=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let q=!1;H.length!==P.cameras.length&&(P.cameras.length=0,q=!0);for(let L=0;L<H.length;L++){let fe=H[L],kt=null;if(p!==null)kt=p.getViewport(fe);else{let gt=f.getViewSubImage(u,fe);kt=gt.viewport,L===0&&(t.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(S))}let Mt=A[L];Mt===void 0&&(Mt=new hn,Mt.layers.enable(L),Mt.viewport=new Ye,A[L]=Mt),Mt.matrix.fromArray(fe.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(fe.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(kt.x,kt.y,kt.width,kt.height),L===0&&(P.matrix.copy(Mt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),q===!0&&P.cameras.push(Mt)}let ut=r.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let L=f.getDepthInformation(H[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(ut&&ut.includes("camera-access")&&b){t.state.unbindTexture(),f=i.getBinding();for(let L=0;L<H.length;L++){let fe=H[L].camera;if(fe){let kt=d[fe];kt||(kt=new lc,d[fe]=kt);let Mt=f.getCameraImage(fe);kt.sourceTexture=Mt}}}}for(let H=0;H<T.length;H++){let q=_[H],ut=T[H];q!==null&&ut!==void 0&&ut.update(q,it,l||o)}qt&&qt(Q,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),x=null}let le=new um;le.setAnimationLoop(ge),this.setAnimationLoop=function(Q){qt=Q},this.dispose=function(){}}},Qs=new Ti,Cy=new Ue;function Ry(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,ju(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,g,w,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(s(m,d),x(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),b(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,g,w):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Pn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Pn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let g=t.get(d),w=g.envMap,S=g.envMapRotation;w&&(m.envMap.value=w,Qs.copy(S),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),m.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(Qs)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,g,w){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*g,m.scale.value=w*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,g){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Pn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function b(m,d){let g=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Py(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(g,w){let S=w.program;i.uniformBlockBinding(g,S)}function l(g,w){let S=r[g.id];S===void 0&&(x(g),S=h(g),r[g.id]=S,g.addEventListener("dispose",m));let T=w.program;i.updateUBOMapping(g,T);let _=t.render.frame;s[g.id]!==_&&(u(g),s[g.id]=_)}function h(g){let w=f();g.__bindingPointIndex=w;let S=n.createBuffer(),T=g.__size,_=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,T,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,S),S}function f(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(g){let w=r[g.id],S=g.uniforms,T=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let _=0,v=S.length;_<v;_++){let M=Array.isArray(S[_])?S[_]:[S[_]];for(let y=0,E=M.length;y<E;y++){let A=M[y];if(p(A,_,y,T)===!0){let P=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],F=0;for(let B=0;B<D.length;B++){let N=D[B],G=b(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,P+F,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(g,w,S,T){let _=g.value,v=w+"_"+S;if(T[v]===void 0)return typeof _=="number"||typeof _=="boolean"?T[v]=_:T[v]=_.clone(),!0;{let M=T[v];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return T[v]=_,!0}else if(M.equals(_)===!1)return M.copy(_),!0}return!1}function x(g){let w=g.uniforms,S=0,T=16;for(let v=0,M=w.length;v<M;v++){let y=Array.isArray(w[v])?w[v]:[w[v]];for(let E=0,A=y.length;E<A;E++){let P=y[E],D=Array.isArray(P.value)?P.value:[P.value];for(let F=0,B=D.length;F<B;F++){let N=D[F],G=b(N),U=S%T,et=U%G.boundary,lt=U+et;S+=et,lt!==0&&T-lt<G.storage&&(S+=T-lt),P.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=G.storage}}}let _=S%T;return _>0&&(S+=T-_),g.__size=S,g.__cache={},this}function b(g){let w={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(w.boundary=4,w.storage=4):g.isVector2?(w.boundary=8,w.storage=8):g.isVector3||g.isColor?(w.boundary=16,w.storage=12):g.isVector4?(w.boundary=16,w.storage=16):g.isMatrix3?(w.boundary=48,w.storage=48):g.isMatrix4?(w.boundary=64,w.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),w}function m(g){let w=g.target;w.removeEventListener("dispose",m);let S=o.indexOf(w.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function d(){for(let g in r)n.deleteBuffer(r[g]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}var Zh=class{constructor(t={}){let{canvas:e=Fp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),b=new Int32Array(4),m=null,d=null,g=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,T=!1;this._outputColorSpace=ai;let _=0,v=0,M=null,y=-1,E=null,A=new Ye,P=new Ye,D=null,F=new pe(0),B=0,N=e.width,G=e.height,U=1,et=null,lt=null,dt=new Ye(0,0,N,G),Yt=new Ye(0,0,N,G),qt=!1,ge=new ac,le=!1,Q=!1,it=new Ue,H=new O,q=new Ye,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Lt(){return M===null?U:1}let L=i;function fe(R,k){return e.getContext(R,k)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",st,!1),L===null){let k="webgl2";if(L=fe(k,R),L===null)throw fe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let kt,Mt,gt,oe,vt,Vt,ve,ne,I,C,W,tt,rt,$,Nt,ht,It,Dt,at,_t,Gt,Ut,xt,$t;function z(){kt=new Zx(L),kt.init(),Ut=new Ty(L,kt),Mt=new Vx(L,kt,t,Ut),gt=new Sy(L,kt),Mt.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),oe=new $x(L),vt=new hy,Vt=new wy(L,kt,gt,vt,Mt,Ut,oe),ve=new Gx(S),ne=new Yx(S),I=new ig(L),xt=new kx(L,I),C=new Kx(L,I,oe,xt),W=new Qx(L,C,I,oe),at=new jx(L,Mt,Vt),ht=new Hx(vt),tt=new ly(S,ve,ne,kt,Mt,xt,ht),rt=new Ry(S,vt),$=new fy,Nt=new by(kt),Dt=new Ox(S,ve,ne,gt,W,p,c),It=new vy(S,W,Mt),$t=new Py(L,oe,Mt,gt),_t=new Bx(L,kt,oe),Gt=new Jx(L,kt,oe),oe.programs=tt.programs,S.capabilities=Mt,S.extensions=kt,S.properties=vt,S.renderLists=$,S.shadowMap=It,S.state=gt,S.info=oe}z();let ct=new gf(S,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=kt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=kt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(N,G,!1))},this.getSize=function(R){return R.set(N,G)},this.setSize=function(R,k,Y=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,G=k,e.width=Math.floor(R*U),e.height=Math.floor(k*U),Y===!0&&(e.style.width=R+"px",e.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(N*U,G*U).floor()},this.setDrawingBufferSize=function(R,k,Y){N=R,G=k,U=Y,e.width=Math.floor(R*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(dt)},this.setViewport=function(R,k,Y,Z){R.isVector4?dt.set(R.x,R.y,R.z,R.w):dt.set(R,k,Y,Z),gt.viewport(A.copy(dt).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(Yt)},this.setScissor=function(R,k,Y,Z){R.isVector4?Yt.set(R.x,R.y,R.z,R.w):Yt.set(R,k,Y,Z),gt.scissor(P.copy(Yt).multiplyScalar(U).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(R){gt.setScissorTest(qt=R)},this.setOpaqueSort=function(R){et=R},this.setTransparentSort=function(R){lt=R},this.getClearColor=function(R){return R.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,Y=!0){let Z=0;if(R){let V=!1;if(M!==null){let ot=M.texture.format;V=ot===mh||ot===ph||ot===dh}if(V){let ot=M.texture.type,yt=ot===or||ot===fs||ot===Ko||ot===$o||ot===uh||ot===fh,Et=Dt.getClearColor(),St=Dt.getClearAlpha(),Ht=Et.r,Wt=Et.g,zt=Et.b;yt?(x[0]=Ht,x[1]=Wt,x[2]=zt,x[3]=St,L.clearBufferuiv(L.COLOR,0,x)):(b[0]=Ht,b[1]=Wt,b[2]=zt,b[3]=St,L.clearBufferiv(L.COLOR,0,b))}else Z|=L.COLOR_BUFFER_BIT}k&&(Z|=L.DEPTH_BUFFER_BIT),Y&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Dt.dispose(),$.dispose(),Nt.dispose(),vt.dispose(),ve.dispose(),ne.dispose(),W.dispose(),xt.dispose(),$t.dispose(),tt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Yi),ct.removeEventListener("sessionend",Uf),vs.stop()};function ft(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let R=oe.autoReset,k=It.enabled,Y=It.autoUpdate,Z=It.needsUpdate,V=It.type;z(),oe.autoReset=R,It.enabled=k,It.autoUpdate=Y,It.needsUpdate=Z,It.type=V}function st(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function nt(R){let k=R.target;k.removeEventListener("dispose",nt),Rt(k)}function Rt(R){Kt(R),vt.remove(R)}function Kt(R){let k=vt.get(R).programs;k!==void 0&&(k.forEach(function(Y){tt.releaseProgram(Y)}),R.isShaderMaterial&&tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,Y,Z,V,ot){k===null&&(k=ut);let yt=V.isMesh&&V.matrixWorld.determinant()<0,Et=t1(R,k,Y,Z,V);gt.setMaterial(Z,yt);let St=Y.index,Ht=1;if(Z.wireframe===!0){if(St=C.getWireframeAttribute(Y),St===void 0)return;Ht=2}let Wt=Y.drawRange,zt=Y.attributes.position,ie=Wt.start*Ht,Me=(Wt.start+Wt.count)*Ht;ot!==null&&(ie=Math.max(ie,ot.start*Ht),Me=Math.min(Me,(ot.start+ot.count)*Ht)),St!==null?(ie=Math.max(ie,0),Me=Math.min(Me,St.count)):zt!=null&&(ie=Math.max(ie,0),Me=Math.min(Me,zt.count));let qe=Me-ie;if(qe<0||qe===1/0)return;xt.setup(V,Z,Et,Y,St);let Pe,Te=_t;if(St!==null&&(Pe=I.get(St),Te=Gt,Te.setIndex(Pe)),V.isMesh)Z.wireframe===!0?(gt.setLineWidth(Z.wireframeLinewidth*Lt()),Te.setMode(L.LINES)):Te.setMode(L.TRIANGLES);else if(V.isLine){let Bt=Z.linewidth;Bt===void 0&&(Bt=1),gt.setLineWidth(Bt*Lt()),V.isLineSegments?Te.setMode(L.LINES):V.isLineLoop?Te.setMode(L.LINE_LOOP):Te.setMode(L.LINE_STRIP)}else V.isPoints?Te.setMode(L.POINTS):V.isSprite&&Te.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))Te.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Bt=V._multiDrawStarts,Fe=V._multiDrawCounts,de=V._multiDrawCount,ni=St?I.get(St).bytesPerElement:1,lo=vt.get(Z).currentProgram.getUniforms();for(let ii=0;ii<de;ii++)lo.setValue(L,"_gl_DrawID",ii),Te.render(Bt[ii]/ni,Fe[ii])}else if(V.isInstancedMesh)Te.renderInstances(ie,qe,V.count);else if(Y.isInstancedBufferGeometry){let Bt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Fe=Math.min(Y.instanceCount,Bt);Te.renderInstances(ie,qe,Fe)}else Te.render(ie,qe)};function Ce(R,k,Y){R.transparent===!0&&R.side===rr&&R.forceSinglePass===!1?(R.side=Pn,R.needsUpdate=!0,Oc(R,k,Y),R.side=Er,R.needsUpdate=!0,Oc(R,k,Y),R.side=rr):Oc(R,k,Y)}this.compile=function(R,k,Y=null){Y===null&&(Y=R),d=Nt.get(Y),d.init(k),w.push(d),Y.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),R!==Y&&R.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();let Z=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ot=V.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){let Et=ot[yt];Ce(Et,Y,V),Z.add(Et)}else Ce(ot,Y,V),Z.add(ot)}),d=w.pop(),Z},this.compileAsync=function(R,k,Y=null){let Z=this.compile(R,k,Y);return new Promise(V=>{function ot(){if(Z.forEach(function(yt){vt.get(yt).currentProgram.isReady()&&Z.delete(yt)}),Z.size===0){V(R);return}setTimeout(ot,10)}kt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let me=null;function pr(R){me&&me(R)}function Yi(){vs.stop()}function Uf(){vs.start()}let vs=new um;vs.setAnimationLoop(pr),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(R){me=R,ct.setAnimationLoop(R),R===null?vs.stop():vs.start()},ct.addEventListener("sessionstart",Yi),ct.addEventListener("sessionend",Uf),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,k,M),d=Nt.get(R,w.length),d.init(k),w.push(d),it.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ge.setFromProjectionMatrix(it,Hi,k.reversedDepth),Q=this.localClippingEnabled,le=ht.init(this.clippingPlanes,Q),m=$.get(R,g.length),m.init(),g.push(m),ct.enabled===!0&&ct.isPresenting===!0){let ot=S.xr.getDepthSensingMesh();ot!==null&&A0(ot,k,-1/0,S.sortObjects)}A0(R,k,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(et,lt),Pt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Pt&&Dt.addToRenderList(m,R),this.info.render.frame++,le===!0&&ht.beginShadows();let Y=d.state.shadowsArray;It.render(Y,R,k),le===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,V=m.transmissive;if(d.setupLights(),k.isArrayCamera){let ot=k.cameras;if(V.length>0)for(let yt=0,Et=ot.length;yt<Et;yt++){let St=ot[yt];zf(Z,V,R,St)}Pt&&Dt.render(R);for(let yt=0,Et=ot.length;yt<Et;yt++){let St=ot[yt];Nf(m,R,St,St.viewport)}}else V.length>0&&zf(Z,V,R,k),Pt&&Dt.render(R),Nf(m,R,k);M!==null&&v===0&&(Vt.updateMultisampleRenderTarget(M),Vt.updateRenderTargetMipmap(M)),R.isScene===!0&&R.onAfterRender(S,R,k),xt.resetDefaultState(),y=-1,E=null,w.pop(),w.length>0?(d=w[w.length-1],le===!0&&ht.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function A0(R,k,Y,Z){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ge.intersectsSprite(R)){Z&&q.setFromMatrixPosition(R.matrixWorld).applyMatrix4(it);let yt=W.update(R),Et=R.material;Et.visible&&m.push(R,yt,Et,Y,q.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ge.intersectsObject(R))){let yt=W.update(R),Et=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),q.copy(R.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),q.copy(yt.boundingSphere.center)),q.applyMatrix4(R.matrixWorld).applyMatrix4(it)),Array.isArray(Et)){let St=yt.groups;for(let Ht=0,Wt=St.length;Ht<Wt;Ht++){let zt=St[Ht],ie=Et[zt.materialIndex];ie&&ie.visible&&m.push(R,yt,ie,Y,q.z,zt)}}else Et.visible&&m.push(R,yt,Et,Y,q.z,null)}}let ot=R.children;for(let yt=0,Et=ot.length;yt<Et;yt++)A0(ot[yt],k,Y,Z)}function Nf(R,k,Y,Z){let V=R.opaque,ot=R.transmissive,yt=R.transparent;d.setupLightsView(Y),le===!0&&ht.setGlobalState(S.clippingPlanes,Y),Z&&gt.viewport(A.copy(Z)),V.length>0&&Fc(V,k,Y),ot.length>0&&Fc(ot,k,Y),yt.length>0&&Fc(yt,k,Y),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function zf(R,k,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new wi(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Jo:or,minFilter:sr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let ot=d.state.transmissionRenderTarget[Z.id],yt=Z.viewport||A;ot.setSize(yt.z*S.transmissionResolutionScale,yt.w*S.transmissionResolutionScale);let Et=S.getRenderTarget(),St=S.getActiveCubeFace(),Ht=S.getActiveMipmapLevel();S.setRenderTarget(ot),S.getClearColor(F),B=S.getClearAlpha(),B<1&&S.setClearColor(16777215,.5),S.clear(),Pt&&Dt.render(Y);let Wt=S.toneMapping;S.toneMapping=Pr;let zt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),le===!0&&ht.setGlobalState(S.clippingPlanes,Z),Fc(R,Y,Z),Vt.updateMultisampleRenderTarget(ot),Vt.updateRenderTargetMipmap(ot),kt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Me=0,qe=k.length;Me<qe;Me++){let Pe=k[Me],Te=Pe.object,Bt=Pe.geometry,Fe=Pe.material,de=Pe.group;if(Fe.side===rr&&Te.layers.test(Z.layers)){let ni=Fe.side;Fe.side=Pn,Fe.needsUpdate=!0,Ff(Te,Y,Z,Bt,Fe,de),Fe.side=ni,Fe.needsUpdate=!0,ie=!0}}ie===!0&&(Vt.updateMultisampleRenderTarget(ot),Vt.updateRenderTargetMipmap(ot))}S.setRenderTarget(Et,St,Ht),S.setClearColor(F,B),zt!==void 0&&(Z.viewport=zt),S.toneMapping=Wt}function Fc(R,k,Y){let Z=k.isScene===!0?k.overrideMaterial:null;for(let V=0,ot=R.length;V<ot;V++){let yt=R[V],Et=yt.object,St=yt.geometry,Ht=yt.group,Wt=yt.material;Wt.allowOverride===!0&&Z!==null&&(Wt=Z),Et.layers.test(Y.layers)&&Ff(Et,k,Y,St,Wt,Ht)}}function Ff(R,k,Y,Z,V,ot){R.onBeforeRender(S,k,Y,Z,V,ot),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(S,k,Y,Z,R,ot),V.transparent===!0&&V.side===rr&&V.forceSinglePass===!1?(V.side=Pn,V.needsUpdate=!0,S.renderBufferDirect(Y,k,Z,V,R,ot),V.side=Er,V.needsUpdate=!0,S.renderBufferDirect(Y,k,Z,V,R,ot),V.side=rr):S.renderBufferDirect(Y,k,Z,V,R,ot),R.onAfterRender(S,k,Y,Z,V,ot)}function Oc(R,k,Y){k.isScene!==!0&&(k=ut);let Z=vt.get(R),V=d.state.lights,ot=d.state.shadowsArray,yt=V.state.version,Et=tt.getParameters(R,V.state,ot,k,Y),St=tt.getProgramCacheKey(Et),Ht=Z.programs;Z.environment=R.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(R.isMeshStandardMaterial?ne:ve).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Ht===void 0&&(R.addEventListener("dispose",nt),Ht=new Map,Z.programs=Ht);let Wt=Ht.get(St);if(Wt!==void 0){if(Z.currentProgram===Wt&&Z.lightsStateVersion===yt)return kf(R,Et),Wt}else Et.uniforms=tt.getUniforms(R),R.onBeforeCompile(Et,S),Wt=tt.acquireProgram(Et,St),Ht.set(St,Wt),Z.uniforms=Et.uniforms;let zt=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=ht.uniform),kf(R,Et),Z.needsLights=n1(R),Z.lightsStateVersion=yt,Z.needsLights&&(zt.ambientLightColor.value=V.state.ambient,zt.lightProbe.value=V.state.probe,zt.directionalLights.value=V.state.directional,zt.directionalLightShadows.value=V.state.directionalShadow,zt.spotLights.value=V.state.spot,zt.spotLightShadows.value=V.state.spotShadow,zt.rectAreaLights.value=V.state.rectArea,zt.ltc_1.value=V.state.rectAreaLTC1,zt.ltc_2.value=V.state.rectAreaLTC2,zt.pointLights.value=V.state.point,zt.pointLightShadows.value=V.state.pointShadow,zt.hemisphereLights.value=V.state.hemi,zt.directionalShadowMap.value=V.state.directionalShadowMap,zt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,zt.spotShadowMap.value=V.state.spotShadowMap,zt.spotLightMatrix.value=V.state.spotLightMatrix,zt.spotLightMap.value=V.state.spotLightMap,zt.pointShadowMap.value=V.state.pointShadowMap,zt.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=Wt,Z.uniformsList=null,Wt}function Of(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=ea.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function kf(R,k){let Y=vt.get(R);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function t1(R,k,Y,Z,V){k.isScene!==!0&&(k=ut),Vt.resetTextureUnits();let ot=k.fog,yt=Z.isMeshStandardMaterial?k.environment:null,Et=M===null?S.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Vs,St=(Z.isMeshStandardMaterial?ne:ve).get(Z.envMap||yt),Ht=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Wt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),zt=!!Y.morphAttributes.position,ie=!!Y.morphAttributes.normal,Me=!!Y.morphAttributes.color,qe=Pr;Z.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(qe=S.toneMapping);let Pe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Te=Pe!==void 0?Pe.length:0,Bt=vt.get(Z),Fe=d.state.lights;if(le===!0&&(Q===!0||R!==E)){let On=R===E&&Z.id===y;ht.setState(Z,R,On)}let de=!1;Z.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Fe.state.version||Bt.outputColorSpace!==Et||V.isBatchedMesh&&Bt.batching===!1||!V.isBatchedMesh&&Bt.batching===!0||V.isBatchedMesh&&Bt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Bt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Bt.instancing===!1||!V.isInstancedMesh&&Bt.instancing===!0||V.isSkinnedMesh&&Bt.skinning===!1||!V.isSkinnedMesh&&Bt.skinning===!0||V.isInstancedMesh&&Bt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Bt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Bt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Bt.instancingMorph===!1&&V.morphTexture!==null||Bt.envMap!==St||Z.fog===!0&&Bt.fog!==ot||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ht.numPlanes||Bt.numIntersection!==ht.numIntersection)||Bt.vertexAlphas!==Ht||Bt.vertexTangents!==Wt||Bt.morphTargets!==zt||Bt.morphNormals!==ie||Bt.morphColors!==Me||Bt.toneMapping!==qe||Bt.morphTargetsCount!==Te)&&(de=!0):(de=!0,Bt.__version=Z.version);let ni=Bt.currentProgram;de===!0&&(ni=Oc(Z,k,V));let lo=!1,ii=!1,ua=!1,Oe=ni.getUniforms(),pi=Bt.uniforms;if(gt.useProgram(ni.program)&&(lo=!0,ii=!0,ua=!0),Z.id!==y&&(y=Z.id,ii=!0),lo||E!==R){gt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Oe.setValue(L,"projectionMatrix",R.projectionMatrix),Oe.setValue(L,"viewMatrix",R.matrixWorldInverse);let Wn=Oe.map.cameraPosition;Wn!==void 0&&Wn.setValue(L,H.setFromMatrixPosition(R.matrixWorld)),Mt.logarithmicDepthBuffer&&Oe.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Oe.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,ii=!0,ua=!0)}if(V.isSkinnedMesh){Oe.setOptional(L,V,"bindMatrix"),Oe.setOptional(L,V,"bindMatrixInverse");let On=V.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Oe.setValue(L,"boneTexture",On.boneTexture,Vt))}V.isBatchedMesh&&(Oe.setOptional(L,V,"batchingTexture"),Oe.setValue(L,"batchingTexture",V._matricesTexture,Vt),Oe.setOptional(L,V,"batchingIdTexture"),Oe.setValue(L,"batchingIdTexture",V._indirectTexture,Vt),Oe.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&Oe.setValue(L,"batchingColorTexture",V._colorsTexture,Vt));let mi=Y.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&at.update(V,Y,ni),(ii||Bt.receiveShadow!==V.receiveShadow)&&(Bt.receiveShadow=V.receiveShadow,Oe.setValue(L,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(pi.envMap.value=St,pi.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(pi.envMapIntensity.value=k.environmentIntensity),ii&&(Oe.setValue(L,"toneMappingExposure",S.toneMappingExposure),Bt.needsLights&&e1(pi,ua),ot&&Z.fog===!0&&rt.refreshFogUniforms(pi,ot),rt.refreshMaterialUniforms(pi,Z,U,G,d.state.transmissionRenderTarget[R.id]),ea.upload(L,Of(Bt),pi,Vt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ea.upload(L,Of(Bt),pi,Vt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Oe.setValue(L,"center",V.center),Oe.setValue(L,"modelViewMatrix",V.modelViewMatrix),Oe.setValue(L,"normalMatrix",V.normalMatrix),Oe.setValue(L,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let On=Z.uniformsGroups;for(let Wn=0,C0=On.length;Wn<C0;Wn++){let Ms=On[Wn];$t.update(Ms,ni),$t.bind(Ms,ni)}}return ni}function e1(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function n1(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(R,k,Y){let Z=vt.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),vt.get(R.texture).__webglTexture=k,vt.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let Y=vt.get(R);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};let i1=L.createFramebuffer();this.setRenderTarget=function(R,k=0,Y=0){M=R,_=k,v=Y;let Z=!0,V=null,ot=!1,yt=!1;if(R){let St=vt.get(R);if(St.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(L.FRAMEBUFFER,null),Z=!1;else if(St.__webglFramebuffer===void 0)Vt.setupRenderTarget(R);else if(St.__hasExternalTextures)Vt.rebindTextures(R,vt.get(R.texture).__webglTexture,vt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let zt=R.depthTexture;if(St.__boundDepthTexture!==zt){if(zt!==null&&vt.has(zt)&&(R.width!==zt.image.width||R.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(R)}}let Ht=R.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(yt=!0);let Wt=vt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Wt[k])?V=Wt[k][Y]:V=Wt[k],ot=!0):R.samples>0&&Vt.useMultisampledRTT(R)===!1?V=vt.get(R).__webglMultisampledFramebuffer:Array.isArray(Wt)?V=Wt[Y]:V=Wt,A.copy(R.viewport),P.copy(R.scissor),D=R.scissorTest}else A.copy(dt).multiplyScalar(U).floor(),P.copy(Yt).multiplyScalar(U).floor(),D=qt;if(Y!==0&&(V=i1),gt.bindFramebuffer(L.FRAMEBUFFER,V)&&Z&&gt.drawBuffers(R,V),gt.viewport(A),gt.scissor(P),gt.setScissorTest(D),ot){let St=vt.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,St.__webglTexture,Y)}else if(yt){let St=k;for(let Ht=0;Ht<R.textures.length;Ht++){let Wt=vt.get(R.textures[Ht]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,Y,St)}}else if(R!==null&&Y!==0){let St=vt.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,Y)}y=-1},this.readRenderTargetPixels=function(R,k,Y,Z,V,ot,yt,Et=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(St=St[yt]),St){gt.bindFramebuffer(L.FRAMEBUFFER,St);try{let Ht=R.textures[Et],Wt=Ht.format,zt=Ht.type;if(!Mt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-Z&&Y>=0&&Y<=R.height-V&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Et),L.readPixels(k,Y,Z,V,Ut.convert(Wt),Ut.convert(zt),ot))}finally{let Ht=M!==null?vt.get(M).__webglFramebuffer:null;gt.bindFramebuffer(L.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(R,k,Y,Z,V,ot,yt,Et=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(St=St[yt]),St)if(k>=0&&k<=R.width-Z&&Y>=0&&Y<=R.height-V){gt.bindFramebuffer(L.FRAMEBUFFER,St);let Ht=R.textures[Et],Wt=Ht.format,zt=Ht.type;if(!Mt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ie),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Et),L.readPixels(k,Y,Z,V,Ut.convert(Wt),Ut.convert(zt),0);let Me=M!==null?vt.get(M).__webglFramebuffer:null;gt.bindFramebuffer(L.FRAMEBUFFER,Me);let qe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Op(L,qe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ie),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.deleteBuffer(ie),L.deleteSync(qe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,Y=0){let Z=Math.pow(2,-Y),V=Math.floor(R.image.width*Z),ot=Math.floor(R.image.height*Z),yt=k!==null?k.x:0,Et=k!==null?k.y:0;Vt.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,yt,Et,V,ot),gt.unbindTexture()};let r1=L.createFramebuffer(),s1=L.createFramebuffer();this.copyTextureToTexture=function(R,k,Y=null,Z=null,V=0,ot=null){ot===null&&(V!==0?(Wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=V,V=0):ot=0);let yt,Et,St,Ht,Wt,zt,ie,Me,qe,Pe=R.isCompressedTexture?R.mipmaps[ot]:R.image;if(Y!==null)yt=Y.max.x-Y.min.x,Et=Y.max.y-Y.min.y,St=Y.isBox3?Y.max.z-Y.min.z:1,Ht=Y.min.x,Wt=Y.min.y,zt=Y.isBox3?Y.min.z:0;else{let mi=Math.pow(2,-V);yt=Math.floor(Pe.width*mi),Et=Math.floor(Pe.height*mi),R.isDataArrayTexture?St=Pe.depth:R.isData3DTexture?St=Math.floor(Pe.depth*mi):St=1,Ht=0,Wt=0,zt=0}Z!==null?(ie=Z.x,Me=Z.y,qe=Z.z):(ie=0,Me=0,qe=0);let Te=Ut.convert(k.format),Bt=Ut.convert(k.type),Fe;k.isData3DTexture?(Vt.setTexture3D(k,0),Fe=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Vt.setTexture2DArray(k,0),Fe=L.TEXTURE_2D_ARRAY):(Vt.setTexture2D(k,0),Fe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let de=L.getParameter(L.UNPACK_ROW_LENGTH),ni=L.getParameter(L.UNPACK_IMAGE_HEIGHT),lo=L.getParameter(L.UNPACK_SKIP_PIXELS),ii=L.getParameter(L.UNPACK_SKIP_ROWS),ua=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Pe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ht),L.pixelStorei(L.UNPACK_SKIP_ROWS,Wt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zt);let Oe=R.isDataArrayTexture||R.isData3DTexture,pi=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let mi=vt.get(R),On=vt.get(k),Wn=vt.get(mi.__renderTarget),C0=vt.get(On.__renderTarget);gt.bindFramebuffer(L.READ_FRAMEBUFFER,Wn.__webglFramebuffer),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,C0.__webglFramebuffer);for(let Ms=0;Ms<St;Ms++)Oe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(R).__webglTexture,V,zt+Ms),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(k).__webglTexture,ot,qe+Ms)),L.blitFramebuffer(Ht,Wt,yt,Et,ie,Me,yt,Et,L.DEPTH_BUFFER_BIT,L.NEAREST);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||R.isRenderTargetTexture||vt.has(R)){let mi=vt.get(R),On=vt.get(k);gt.bindFramebuffer(L.READ_FRAMEBUFFER,r1),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,s1);for(let Wn=0;Wn<St;Wn++)Oe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mi.__webglTexture,V,zt+Wn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mi.__webglTexture,V),pi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,On.__webglTexture,ot,qe+Wn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,On.__webglTexture,ot),V!==0?L.blitFramebuffer(Ht,Wt,yt,Et,ie,Me,yt,Et,L.COLOR_BUFFER_BIT,L.NEAREST):pi?L.copyTexSubImage3D(Fe,ot,ie,Me,qe+Wn,Ht,Wt,yt,Et):L.copyTexSubImage2D(Fe,ot,ie,Me,Ht,Wt,yt,Et);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else pi?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Fe,ot,ie,Me,qe,yt,Et,St,Te,Bt,Pe.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Fe,ot,ie,Me,qe,yt,Et,St,Te,Pe.data):L.texSubImage3D(Fe,ot,ie,Me,qe,yt,Et,St,Te,Bt,Pe):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ot,ie,Me,yt,Et,Te,Bt,Pe.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ot,ie,Me,Pe.width,Pe.height,Te,Pe.data):L.texSubImage2D(L.TEXTURE_2D,ot,ie,Me,yt,Et,Te,Bt,Pe);L.pixelStorei(L.UNPACK_ROW_LENGTH,de),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ni),L.pixelStorei(L.UNPACK_SKIP_PIXELS,lo),L.pixelStorei(L.UNPACK_SKIP_ROWS,ii),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ua),ot===0&&k.generateMipmaps&&L.generateMipmap(Fe),gt.unbindTexture()},this.initRenderTarget=function(R){vt.get(R).__webglFramebuffer===void 0&&Vt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Vt.setTextureCube(R,0):R.isData3DTexture?Vt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Vt.setTexture2DArray(R,0):Vt.setTexture2D(R,0),gt.unbindTexture()},this.resetState=function(){_=0,v=0,M=null,gt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};function Tn(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d")}var Ee=1,pn=2,J=3,ym=4,j=5,_f=6,At=7,Le=8,ia=9,gm=new as,Iy=new Zo(.5,10,7),Ly=new hc(.55,0),xm=new qs(.5,.5,1,12),Dy=new hi,Uy=new ls(.38,.12,7,20),Ny=new O(0,1,0),Lr=new O,bm=new Zt,bf=new Gi,zy=new Ti,Fy=new O,Oy=new O,yf=new Ue,Ot=class{constructor(){K(this,"positions",[]);K(this,"normals",[]);K(this,"color",[]);K(this,"indices",[]);K(this,"uvs",[]);K(this,"root",new Ue)}frame(t,e,i,r,s){let o=this.root;this.root=o.clone().multiply(new Ue().makeRotationY(r).setPosition(t,e,i)),s(),this.root=o}shape(t,e,i,r,s,o,a,c,l=0,h=0,f=0,u=0,p){Number.isNaN(h)||bf.setFromEuler(zy.set(h,f,u,"YXZ")),yf.compose(Fy.set(e,i,r),bf,Oy.set(s,o,a)).premultiply(this.root),bm.getNormalMatrix(yf);let{position:x,normal:b,uv:m}=t.attributes,d=this.positions.length/3,g=(c>>16)/255,w=(c>>8&255)/255,S=(c&255)/255;for(let T=0;T<x.count;T++)Lr.fromBufferAttribute(x,T).applyMatrix4(yf),this.positions.push(Lr.x,Lr.y,Lr.z),Lr.fromBufferAttribute(b,T).applyNormalMatrix(bm),this.normals.push(Lr.x,Lr.y,Lr.z),this.color.push(g,w,S,l),p?this.uvs.push(p[0]+m.getX(T)*p[2],p[1]+m.getY(T)*p[3]):this.uvs.push(0,0);if(t.index)for(let T=0;T<t.index.count;T++)this.indices.push(t.index.getX(T)+d);else for(let T=0;T<x.count;T++)this.indices.push(T+d)}b(t,e,i,r,s,o,a,c=0,l=0,h=0,f=0){this.shape(gm,t,e,i,r,s,o,a,c,l,h,f)}s(t,e,i,r,s,o,a,c=0,l=0,h=0,f=0){this.shape(Iy,t,e,i,r,s,o,a,c,l,h,f)}r(t,e,i,r,s,o,a,c=0,l=0,h=0,f=0){this.shape(Ly,t,e,i,r,s,o,a,c,l,h,f)}c(t,e,i,r,s,o,a,c=0,l=0,h=0,f=0){this.shape(xm,t,e,i,r,s,o,a,c,l,h,f)}ring(t,e,i,r,s,o,a,c=0,l=0,h=0,f=0){this.shape(Uy,t,e,i,r,s,o,a,c,l,h,f)}label(t,e,i,r,s,o,a=0,c=0){this.shape(Dy,t,e,i,r,s,1,16777215,_f,c,a,0,o)}line(t,e,i,r,s=0,o=!1){let a=Lr.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),c=a.length();bf.setFromUnitVectors(Ny,a.normalize()),this.shape(o?gm:xm,(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,i,c,i,r,s,NaN)}panel(t,e,i,r,s,o,a=0){let c=[t,e,i,r].map(f=>new O(...f).applyMatrix4(this.root)),l=c[1].clone().sub(c[0]).cross(c[2].clone().sub(c[0])).normalize();l.dot(new O(...s).transformDirection(this.root))<0&&(l.negate(),c.reverse());let h=this.positions.length/3;for(let f of c)this.positions.push(f.x,f.y,f.z),this.normals.push(l.x,l.y,l.z),this.color.push((o>>16)/255,(o>>8&255)/255,(o&255)/255,a),this.uvs.push(0,0);this.indices.push(h,h+1,h+2,h,h+2,h+3)}mesh(t){let e=new He;return e.setAttribute("position",new re(this.positions,3)),e.setAttribute("normal",new re(this.normals,3)),e.setAttribute("coat",new re(this.color,4)),e.setAttribute("uv",new re(this.uvs,2)),e.setIndex(this.indices),new un(e,t)}};function _m(n=512){let t=ln(714),e=new Uint8Array(n*n*4),i=new Float32Array(n*n);for(let s=4;s<=n;s*=2){let o=Float32Array.from({length:s*s},()=>t()-.5);for(let a=0;a<n*n;a++){let c=a%n*s/n,l=Math.floor(a/n)*s/n,h=Math.floor(c),f=Math.floor(l),u=c-h,p=l-f,x=(h+1)%s,b=(f+1)%s;i[a]+=((o[h+f*s]*(1-u)+o[x+f*s]*u)*(1-p)+(o[h+b*s]*(1-u)+o[x+b*s]*u)*p)*Math.pow(4/s,.44)}}for(let s=0;s<n*n;s++)e[s*4]=Math.max(0,Math.min(255,128+i[s]*154)),e[s*4+1]=t()*255,e[s*4+2]=t()*255,e[s*4+3]=255;let r=new oc(e,n,n);return r.wrapS=r.wrapT=Ho,r.generateMipmaps=!0,r.minFilter=sr,r.magFilter=ci,r.needsUpdate=!0,r}function ky(){let n=Tn(1024,1024);n.fillStyle="white",n.fillRect(0,0,1024,1024),n.scale(16,16),n.translate(32,36),n.shadowColor="black",n.shadowBlur=18,n.fillStyle="#111";for(let e of Qi)n.fillRect(e.x-e.w*.48,e.z-e.d*.48,e.w*.96,e.d*.96);n.shadowBlur=8;for(let e of Qi)n.fillRect(e.x-e.w*.44,e.z-e.d*.44,e.w*.88,e.d*.88);let t=new en(n.canvas);return t.flipY=!1,t}function By(){let n=Tn(512,512);n.fillStyle="#000",n.fillRect(0,0,512,512),n.scale(8,8),n.translate(32,36),n.globalCompositeOperation="lighter";function t(i,r,s,o){let a=n.createRadialGradient(i,r,0,i,r,s);a.addColorStop(0,o),a.addColorStop(.43,o+"95"),a.addColorStop(1,o+"00"),n.fillStyle=a,n.fillRect(i-s,r-s,s*2,s*2)}for(let i of[-17.03,-11.57])for(let r of[-2,6.15])t(i,r,4.9,"#ca7e48");for(let i of[-18.5,-14.25,-10])t(i,2,4.2,"#24b7b1");for(let i of[-6.65,-2.96,.73])t(14.24,i,5.95,"#c58540");for(let i of[-21.25,-16.88,-12.65])for(let r of[12.5,17.7,24.55])t(r,i,5.25,"#5383a3");for(let i of[10.8,14.25,17.7])t(-i,-12,4.3,"#d77443"),t(-i,16,4.1,"#d89e46"),t(i,11,4.1,"#49a573");for(let i of[-1,1]){for(let r of[-14,-7,1,9,15])t(26*i,r,5.1,r>0?"#c5843e":"#406281");t(22.74,-3.2+1.44*i,4.8,"#175388")}for(let i of[11.5,15.9])t(i,6.62,4.56,"#83c5b1"),t(i,15.37,4.21,"#bd813e");for(let i of[-16.52,-12.11])t(i,10.7,4.7,"#dc9e61"),t(i,20.21,4.72,"#6f9ebc"),t(i,24.24,4.1,"#657e92");t(-14.3,7.91,2.4,"#4bacc0"),t(-14.3,7.65,1.21,"#f79841"),t(4.4,5.2,3.25,"#d39e53"),t(-4.9,-21.3,3,"#ab8042");let e=new en(n.canvas);return e.flipY=!1,e}var Vy=[[6.1,5.6,7.35,8,1.28,.9,.45,0],[-6.1,5.6,-2,9,1.6,.95,.48,0],[6.1,5.6,-10.1,9,1.26,.79,.42,0],[-6.1,5.6,-18.6,9,1.2,.84,.41,0],[-6.1,5.6,15,9,.56,.76,1,0],[6.1,5.6,-26,9,.65,.9,1,0],[-3.65,2,-7.2,8,2.8,.89,.16,1],[4.9,2,18.5,7,2.5,.82,.14,1],[4.35,1.15,5,5,1.28,1.03,.6,0],[-4.9,1.15,-21.4,5,1,.77,.38,0],[8.45,4.2,-3,8,1.62,.21,.085,0],[-8.4,3.65,4,8,.08,1,1.14,0],[0,2,-30.5,6,1.6,.1,.06,0]],Hy=`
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
}`,Gy=`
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
    ${Vy.map(([n,t,e,i,r,s,o,a])=>`light+=lamp(vec3(${n},${t},${e}),${i}.0,vec3(${r},${s},${o})${a?"*flick":""},n,v,shine);`).join(`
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
}`;function vm(n,t,e){return new ye({vertexShader:Hy,fragmentShader:Gy,uniforms:{noiseMap:{value:t},ao:{value:ky()},spill:{value:By()},atlas:{value:n},mirror:{value:e},reflectOn:{value:1},wet:{value:1},flash:{value:0},hand:{value:0},t:{value:0},pulse:{value:new O}}})}function Mm(n){let t=new ye({side:Pn,depthWrite:!1,uniforms:{noiseMap:{value:n}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D noiseMap;varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec2 st=d.xz/max(.05,d.y+.18);
      float n=texture2D(noiseMap,st*.18).r+.3*texture2D(noiseMap,st*.58).r;
      vec3 a=mix(vec3(.58,.64,.7),vec3(.073,.115,.2),smoothstep(.0,.95,d.y));
      gl_FragColor=vec4(a*(.74+n*.32),1.);
    }`}),e=new un(new Zo(104,32,18),t);return e.renderOrder=-1,e}var Wy={D:"M0 0 H50 L66 14 V104 L51 120 H0Z M23 21 V99 H39 L43 95 V25 L39 21Z",E:"M0 0 H58 V22 H23 V48 H52 V69 H23 V98 H59 V120 H0Z",A:"M13 0 H56 L70 120 H46 L44 95 H24 L22 120 H-1Z M29 74 H41 L36 21 H34Z",C:"M14 0 H52 L66 14 V44 H42 V25 L38 21 H27 L23 25 V95 L27 99 H38 L42 95 V74 H66 V106 L52 120 H14 L0 106 V14Z",U:"M0 0 H23 V94 L28 99 H38 L43 94 V0 H66 V106 L52 120 H14 L0 106Z",R:"M0 0 H52 L66 14 V53 L55 64 L66 74 V120 H43 V80 L37 74 H23 V120 H0Z M23 21 V53 H38 L43 48 V25 L39 21Z",N:"M0 0 H24 L45 66 L43 0 H65 V120 H41 L20 53 L22 120 H0Z",T:"M0 0 H64 V22 H44 V120 H20 V22 H0Z"};function Sm(n,t=!1){let e=n.getContext("2d"),i=ln(344);n.width=t?780:1560,n.height=t?403:806,e.scale(t?1.5:3,t?1.5:3);function r(a,c,l){e.save(),e.translate(1,c),e.scale(l,1),e.fillStyle="#eae8d9";for(let h of a)e.fill(new Path2D(Wy[h]),"evenodd"),e.translate(h==="E"?66:h==="A"?77:73,0);e.restore()}r("DEAD",6,1.08),r("CURRENT",137,1.032),e.fillStyle="#ff632e",e.fill(new Path2D("M365 1 H409 L369 49 L399 46 L324 133 L347 74 L320 76Z")),e.globalCompositeOperation="destination-out";for(let a=0;a<(t?6500:35e3);a++){let c=i()*520,l=i()*262;e.fillStyle="rgba(0,0,0,"+(.09+i()**3*.82)+")";let h=i()**7+.15;if(e.fillRect(c,l,h,h*i()*2),a%97===0){e.fillRect(c,l,i()*29,.34);for(let f=0;f<19;f++)e.fillRect(c+i()*11,l+i()*2,.9,.56)}}for(let a=0;a<26;a++){e.strokeStyle="rgba(0,0,0,.68)",e.lineWidth=.4+i()*.7;let c=i()*510,l=i()*247;e.beginPath(),e.moveTo(c,l);for(let h=0;h<6;h++)c+=i()*3-2.5,l+=i()*3,e.lineTo(c,l);e.stroke()}let s=Tn(160,160),o=s.createImageData(160,160);for(let a=0;a<o.data.length;a+=4){let c=i()*255;o.data[a]=o.data[a+1]=o.data[a+2]=c,o.data[a+3]=255}s.putImageData(o,0,0),document.documentElement.style.setProperty("--grit","url("+s.canvas.toDataURL()+")")}var ra=2369332,Jh=4674141,Xy=7565927,wm=3161666,$h=1119771,qy=new O(0,1,0),lr=n=>{let t=$e(n,0,1);return t*t*(3-2*t)},jh=class{constructor(t,e){K(this,"root",new De);K(this,"bent");K(this,"open");K(this,"sleeve");K(this,"anchor",new O);K(this,"axis",new O);K(this,"side");this.side=e;let i=s=>{let o=new Ot;o.s(0,0,-.023,.139,.098,.144,ra,At),o.s(0,.029,-.026,.13,.072,.121,Jh,At),o.b(0,.061,-.023,.062,.008,.05,ra,At,.04),o.b(-.004*e,.066,-.025,.027,.005,.01,13996864);for(let a=0;a<4;a++){let c=(a-1.5)*.031*e,l=[.88,1,.96,.81][a];if(o.s(c,.04,-.076,.036,.057,.061,$h,At),o.s(c,.054,-.071,.029,.032,.043,5200225,0,-.24),s)o.s(c,.009,-.091,.036,.091*l,.051,ra,At,-.13),o.s(c,-.035,-.074,.035,.038,.067,Jh,At,.45),o.b(c,.025,-.115,.026,.007,.005,Xy,At);else{let h=.092*l;o.s(c,.031,-.052-h*.62,.034,.042,h,Jh,At,-.12),o.s(c,.002,-.061-h,.032,.059,.037,ra,At,.48),o.s(c,.043,-.059-h*.79,.029,.017,.024,$h,At)}}return o.s(-.057*e,-.017,-.038,.052,.069,.094,Jh,At,.34,.19*e),o.s((s?-.04:-.079)*e,-.039,-.067,.044,.046,.073,ra,At,.22,(s?-.81:.34)*e),o.c(0,0,.027,.126,.057,.126,$h,At,Math.PI/2),o.c(0,0,.01,.13,.012,.13,5792102,At,Math.PI/2),o.b(0,.062,.029,.079,.012,.035,2436144,At),o.b(.013*e,.071,.029,.029,.006,.014,15302976,j),o.mesh(t)};this.bent=i(!0),this.open=i(!1),this.root.add(this.bent,this.open);let r=new Ot;r.c(0,.5,0,.158,1,.158,wm,At);for(let s of[.07,.14,.39,.55,.77])r.s(0,s,0,.176,.094,.173,wm,At,.12*e);r.c(0,.899,0,.151,.155,.151,$h,At),r.c(0,.856,0,.154,.03,.154,8409913,At),r.c(0,.99,0,.128,.05,.128,ra,At),this.sleeve=r.mesh(t),this.hide()}hide(){this.root.visible=this.sleeve.visible=!1}pose(t,e,i,r,s,o,a){this.root.visible=this.sleeve.visible=!0,this.bent.visible=r,this.open.visible=!r,this.root.position.set(t,e,i),this.root.rotation.set(s,o,a,"YXZ"),this.anchor.set(this.side*(r?.237:.281),r?-.331:-.381,-.066),this.axis.subVectors(this.root.position,this.anchor),this.sleeve.position.copy(this.anchor),this.sleeve.scale.y=this.axis.length(),this.sleeve.quaternion.setFromUnitVectors(qy,this.axis.normalize())}},Qh=class{constructor(t,e){K(this,"arms");this.arms=[new jh(e,-1),new jh(e,1)];for(let i of this.arms)t.add(i.root,i.sleeve)}pose(t,e){for(let r of this.arms)r.hide();let i=Math.min(1,e*1.34);if(t.climb){let r=t.climb.progress;if(t.climb.ride){let s=lr(r/.14)*(1-lr((r-.8)/.2));for(let o of this.arms){let a=(t.climb.ride.up?1:-1)*r*6*Math.PI+o.side*Math.PI/2;o.pose(o.side*.215*i,-.44+(.425+.152*Math.sin(a))*s,-.37-(.14+.07*Math.cos(a))*s,!1,1.18-.25*Math.cos(a),o.side*.23,o.side*.07)}return s}for(let[s,o]of this.arms.entries()){let a=$e((r-.077*s)/.923,0,1),c=lr(a/.33),l=lr((a-.35)/.65);o.pose(o.side*(.25-.066*c+.06*l)*i,-.412+.29*c-.286*l,-.298-.285*c+.35*l,!1,.24-.52*l,o.side*.16,o.side*.15)}return lr(r/.21)*(1-lr((r-.72)/.28))}if(t.swing>0){let r=Fa-t.swing,s=lr((r-.016)/(Oa-.016)),o=lr((r-Oa-.017)/.284),a=s-o,c=Math.sin(Math.PI*a);return this.arms[0].pose((-.295+.268*a-.037*c)*i,-.366+.314*a+.11*c,-.223-.398*a+.025*c,!0,.14+.18*a,-.33+.09*a,-.52+.45*a),lr(r/.105)*(1-lr((r-.241)/.253))}return 0}};var sa=Math.PI,vf=11183243,t0=7413526,Mf=2169114,e0=1250331;function Yy(){let n=Tn(64,64),t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#000000e8"),t.addColorStop(.5,"#0000007f"),t.addColorStop(1,"#00000000"),n.fillStyle=t,n.fillRect(0,0,64,64);let e=new un(new hi(1.58,1.31),new Gs({map:new en(n.canvas),transparent:!0,depthWrite:!1}));return e.rotation.x=-sa/2,e}function Zy(n){let t=[[.76,.259,.159],[.86,.23,.151],[1,.197,.147],[1.23,.256,.157],[1.35,.262,.14],[1.43,.11,.104],[1.435,.012,.015]],e=new He,i=[],r=[],s=ln(n*742);for(let o=0;o<t.length;o++){let[a,c,l]=t[o];for(let h=0;h<20;h++){let f=h*sa/10,u=o*20+h,p=o*20+(h+1)%20;i.push(Math.sin(f)*(c+s()*.022),a-s()*(o===0?.186:.033),Math.cos(f)*(l+s()*.021)+(a-1)*.12),o>0&&r.push(u-20,p-20,p,p,u,u-20)}}return e.setAttribute("position",new re(i,3)),e.setIndex(r),e.computeVertexNormals(),e}function Ky(n,t){let e=new De,i=new De,r=new De;e.add(i),i.add(r),r.position.set(0,1.475,.11);let s=[11575171,10592387,10061952][t],o=[6182216,6308416,3888475][t],a=[3750979,4472635,3749175][t],c=new Ot,l=f=>{f.add(c.mesh(n)),c=new Ot},h=ln(t*465+952);c.shape(Zy(t),0,0,0,1,1,1,o,At),c.c(0,1.45,.119,.137,.21,.16,s,Le,.43),c.r(0,1.259,.203,.207,.334,.068,3550761,At,.17);for(let f of[-1,1]){c.r(.111*f,1.294,.198,.09,.287,.083,8746858,At,.18,0,-f*.44),c.b(.157*f,1.173,.137,.121,.13,.047,o,At,.17,.58*f,.14*f),c.b(.157*f,1.221,.153,.135,.04,.042,7563099,At,.17,.58*f,.14*f);for(let u=0;u<5;u++)c.r(f*(.09+h()*.12),.833+h()*.36,.12,.072,h()*.16,.052,5058857,At,.16,.6*f,h());c.s(.19*f,1.35,.084,.204,.124,.216,o,At)}for(let f=0;f<19;f++)c.r((h()-.5)*.2,1.33-h()*.26,.224,.01+h()*.024,.03+h()*.104,.019,h()>.35?5250074:t0,At,.21,.14,h()-.5);c.b(0,1,.167,.031,.379,.013,3550500,At,.11);for(let f=0;f<5;f++)c.s(.023,.89+f*.069,.168+f*.009,.019,.021,.02,vf);if(t===2)for(let f of[-1,1])c.b(.141*f,1.26,.194,.052,.261,.02,13865273,At,.18,.38*f,-.06*f);l(i),c.s(0,.15,.029,.241,.288,.258,s,Le,.12),c.r(0,.069,.069,.202,.141,.195,8416857,Le),c.r(0,.011,.112,.143,.093,.135,5974821,Le,.45),c.s(0,.051,.152,.153,.105,.058,Mf,At),c.r(0,-.004,.138,.149,.065,.091,s,Le,.07);for(let f=-3;f<=3;f++)c.b(f*.017,.083+.001*f*f,.179-.001*f*f,.015,.011+h()*.016,.012,vf,Le,.14,0,h()*.26),f!==1&&c.b(f*.014,.023,.179-.001*f*f,.012,.008+h()*.015,.011,vf,Le,.24,0,-h()*.31);c.r(0,.133,.16,.047,.09,.063,s,Le,-.29),c.r(0,.104,.183,.042,.025,.022,Mf,Le);for(let f of[-1,1]){c.r(.114*f,.13,.022,.044,.084,.047,s,Le),c.r(.073*f,.112,.121,.073,.06,.079,s,Le,-.11,0,f*.36),c.s(.052*f,.158,.143,.092,.07,.046,2958369,At,0,.23*f,.1*f),c.s(.05*f,.159,.166,.041,.028,.019,16742676,j,0,.17*f,.18*f),c.s(.05*f,.159,.176,.016,.016,.008,16777133,j),c.r(.055*f,.19,.137,.118,.049,.067,s,Le,.27,.31*f,.3*f),c.r(.085*f,.058,.111,.042,.106,.051,7419690,Le,.4,0,-.21*f);for(let u=0;u<5;u++)c.r(f*(.035+h()*.043),h()*.065,.163,.012,.047,.022,t0,Le,.16,0,.13)}if(c.r(-.053,.238,.123,.051,.06,.028,6760224,Le,.6),t!==1){c.s(0,.219,-.024,.253,.182,.235,3223080,At,-.14);for(let f=0;f<23;f++)c.r(h()*.158-.079,.284+h()*.023,.032+h()*.03,.035,h()*.078+.018,.067,Mf,At,-h(),h(),h())}else c.r(.044,.243,.09,.13,.086,.091,t0,Le);l(r);for(let f of[-1,1]){let u=new De,p=new De;i.add(u),u.position.set(.245*f,1.305,.041),u.add(p),p.position.set(.029*f,-.321,0),c.s(.006*f,-.093,0,.18,.356,.199,o,At),c.c(.021*f,-.209,0,.154,.199,.15,o,At,0,0,f*.064);for(let m=0;m<7;m++)c.r(.02*f+.05*Math.sin(m),-.31+h()*.036,.047*Math.cos(m),.07,h()*.117,.071,o,At,.13);c.r(.026*f,-.31,0,.125,.102,.112,s,Le),l(u),c.s(0,-.112,0,.115,.28,.116,s,Le),c.c(0,-.24,0,.077,.147,.086,s,Le),c.r(f*.019,-.143,.029,.063,.135,.042,t0,Le,.19),c.s(0,-.334,0,.104,.143,.069,s,Le);for(let m=0;m<4;m++){let d=(m-1.5)*.025;c.c(d*1.2,-.41,.01,.021,.084,.023,s,Le,-.2,0,d*4),c.c(d*1.37,-.454+h()*.024,.038,.02,.054,.022,8672072,Le,-.89)}c.s(-f*.055,-.347,.028,.037,.099,.044,s,Le,-.52,0,-.54*f),l(p);let x=new De,b=new De;e.add(x),x.position.set(f*.126,.852,0),x.add(b),b.position.set(0,-.42,0),c.s(0,-.159,0,.22,.556,.249,a,At),c.c(0,-.335,0,.176,.195,.19,a,At),c.r(0,-.383,.052,.16,.137,.111,t===1?6570292:a,At),l(x),c.c(0,-.175,0,.15,.374,.159,a,At),c.s(0,-.118,-.021,.17,.308,.188,a,At),c.b(0,-.36,.046,.177,.126,.295,2433314,At),c.s(0,-.357,.147,.175,.117,.19,2433314,At),c.b(0,-.415,.063,.18,.034,.34,e0,At),l(b)}return e}var n0=class{constructor(t,e){K(this,"world");K(this,"models");K(this,"shade",Yy());K(this,"active",new Map);this.world=t,this.models=[0,1,2].map(i=>Ky(e,i))}update(t,e){for(let[i,r]of this.active)t.some(s=>s.id===i)||(this.world.remove(r),this.active.delete(i));for(let i of t){let r=this.active.get(i.id);r||(r=new De,r.add(this.models[(i.id-1)%3].clone(),this.shade.clone()),this.active.set(i.id,r),this.world.add(r));let[s,o]=r.children,[a,c,l]=s.children,[h,,f,u]=a.children,p=Math.min(1,i.dead*2.1),x=i.walk,b=i.pain/.15,m=Math.sin(i.wind/.34*sa),d=an(i.x,i.y)+.004+i.y,g=i.climb?Math.sin(i.climb.progress*Math.PI):0,w=i.stagger/.35;o.visible=!i.climb&&i.grounded,r.position.set(i.x,d,i.z),r.rotation.y=i.yaw,o.position.y=.024,o.scale.y=1+p,s.scale.set(i.scale,el(i),i.scale),s.position.y=(.025*Math.sin(2*x)+.012*Math.sin(4*e+i.id))*(1-p)+p*.204-Math.max(0,i.dead-1.8)*.64,s.rotation.x=-p*1.61+g*.29-w*.165,a.rotation.set(.105+m*.27-b*.32+.041*Math.sin(x),.15*Math.cos(x),.064*Math.cos(x)+.026),h.rotation.set(-.123+b*.27+.067*Math.sin(e*3+i.id),.16*Math.sin(x+.5),.19*Math.sin(e*1.37+i.id)-.126+w*.28);for(let[S,T]of[c,l].entries()){let _=x+S*sa,v=S===0?f:u;T.rotation.x=-Math.sin(_)*.535-.055-g*(S?.33:1.07),T.children[0].rotation.x=Math.max(0,Math.cos(_))*.71+.08,v.rotation.set(-.58-.51*S+.35*Math.sin(_)-m*.6+b*.23-g*(1.5-.28*S),.13*(1-S*2),(.23+.22*Math.sin(_))*(S*2-1)),v.children[0].rotation.x=-.45+.23*Math.sin(_+1)}}}},i0=class{constructor(t){K(this,"camera",new hn(58,1,.01,4));K(this,"stage",new Ws);K(this,"rig",new De);K(this,"hands");K(this,"cell");K(this,"flash");K(this,"mat");this.mat=new ye({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,uniforms:{...t.uniforms,hand:{value:1}}}),this.stage.add(this.rig),this.hands=new Qh(this.stage,this.mat);let e=new Ot,i=1777962,r=4278868,s=9016732,o=13075789,a=16752424,c=6813695,l=(h,f,u,p,x=0,b=0,m=0)=>e.c(b,m,h,f,u,f,p,x,sa/2);l(-.16,.129,.67,i),l(-.34,.109,.31,c,j);for(let h=0;h<10;h++)l(-.45+h*.022,.134,.013,h%3===0?o:r);for(let h of[-1,1]){e.b(.062*h,.016,-.405,.018,.04,.341,s),e.b(.078*h,-.005,-.456,.013,.018,.205,c,j),e.b(.07*h,.029,-.501,.014,.032,.068,o),e.b(.069*h,-.021,-.029,.024,.128,.285,r),e.b(.082*h,-.004,-.035,.006,.027,.257,o),e.b(.054*h,.071,.009,.018,.021,.264,s);for(let f=0;f<8;f++)e.b(.081*h,.035,.088-f*.026,.015,.033,.014,i,0,.28)}l(-.52,.152,.046,i),l(-.541,.144,.011,s),e.b(0,-.04,.012,.141,.118,.32,i),e.b(0,.046,-.008,.139,.062,.334,r),e.b(0,.078,.031,.077,.016,.262,e0);for(let h=0;h<11;h++)e.b(0,.086,.154-h*.024,.084,.013,.013,r);e.b(0,.095,-.022,.093,.019,.093,s),e.ring(0,.146,-.036,.121,.12,.155,i),e.ring(0,.146,-.012,.113,.11,.113,s),e.ring(0,.146,-.004,.091,.091,.039,r),e.b(.058,.145,-.029,.027,.032,.035,o),e.b(0,.146,-.044,.004,.004,.004,16731164,j);for(let h=0;h<5;h++)e.b(-.054,.086,.023+h*.021,.011,.005,.012,c,j);e.b(0,.018,.167,.137,.122,.031,i),e.b(0,.02,.187,.109,.084,.019,r),e.b(0,.021,.198,.087,.051,.009,e0);for(let h=0;h<4;h++)e.b(-.031+h*.02,.022,.204,.013,.022,.004,h===3?a:c,j);for(let h of[-.048,.048])for(let f of[-.012,.052])l(.196,.009,.006,s,0,h,f);e.b(0,-.096,.239,.124,.18,.196,i,0,-.22);for(let h of[-1,1]){let f=.061*h,u=h<0?-.197:.112;e.s(f,-.116,u,.154,.166,.207,2631466,At,-.32);for(let p=0;p<4;p++)e.s(f*1.26,-.064,u-.075+p*.041,.054,.117,.044,3355191,At,.16,0,-.26),e.b(f*1.58,-.056,u-.068+p*.041,.021,.047,.03,2434342,At,.09,0,.21);e.s(f*1.31,-.048,u+.041,.069,.111,.063,2369067,At,-.84),e.line([f,-.144,u+.032],[f*3.5,-.37,u+.316],.19,3291968,At),e.line([f*1.39,-.176,u+.073],[f*1.68,-.205,u+.107],.182,1514015,At)}this.rig.add(e.mesh(this.mat)),e=new Ot,l(.009,.075,.251,i,0,-.102,.024);for(let h=0;h<7;h++)l(-.086+h*.029,.078,.016,o,0,-.102,.024);l(.128,.079,.035,r,0,-.102,.024),l(.149,.053,.011,c,j,-.102,.024),l(.157,.036,.014,e0,0,-.102,.024),this.cell=e.mesh(this.mat),this.rig.add(this.cell),e=new Ot;for(let h=0;h<7;h++)e.r(0,0,-.62,.053,.073,.28,h%2===0?12845055:3592191,j,Math.sin(h*2)*.41,Math.cos(h*2)*.41);this.flash=e.mesh(this.mat),this.rig.add(this.flash)}draw(t,e,i){let r=e.p,s=r.aim,o=r.moving*(1-.84*s),a=Math.sin(r.reload/Va*sa);this.camera.aspect=i,this.camera.fov=i<1?72:58,this.camera.updateProjectionMatrix();let c=this.hands.pose(r,i),l=Math.min(.194,i*.217);this.rig.position.set(c*.109+l*(1-s)+Math.sin(r.bob)*o*.014-a*.07,-c*.49-.146-(1-s)*(i<1?.171:.084)+.007*o*Math.cos(2*r.bob)+Math.sin(e.time*2.3)*.002+a*.024+r.kick*.015,-.51+r.kick*.052-.018*a),this.rig.rotation.set(-c*.26+(1-s)*.066+r.kick*.09+a*.53,(1-s)*.154+a*.54,(1-s)*(-.054+o*.045*Math.sin(r.bob))-a*.54,"YXZ"),this.cell.position.set(-.062*a,0,.21*a),this.flash.visible=r.flash>.022,this.flash.rotation.z=e.time*90,t.clearDepth(),t.render(this.stage,this.camera)}};var no=-4.6+.15,$n=Math.PI,ce=$n/2,_e=3621189,fi=1120541,Ge=9938854,Mc=10376242,r0=12992808,Tm=15325365,io=15707442,ro=2188894,Em=2314858,oa=16764538,Sc=6946784;function Am(n,t,e,i){let r=new Ot,s=(_,v,M,y,E,A,P)=>i(_,v,no+M,y,E,A,P);function o(_,v,M,y,E=0){r.frame(_,M,v,E,()=>{r.b(0,0,0,1.26,.15,.37,_e);for(let A of[-1,1])r.b(0,-.09,.094*A,1.12,.054,.071,y,j);for(let A of[-1,1])r.c(A*.47,.36,0,.034,.76,.034,Ge)}),e(_,no+M-.17,v,2.45,y,.32)}for(let _ of Ta)r.b(_.x,2.08,_.z,_.w,4.16,_.d,7424056,Ee);for(let _ of B0)r.b(_.x,(_.h+_.bottom)/2- -4.6,_.z,_.w,_.h-_.bottom,_.d,3554624,J);for(let _ of As)r.b(_.x,-.11,_.z,_.w,.22,_.d,5856857,J);let a=[-1,1].map(_=>{let v=new Ot;for(let y of xr)v.frame(y.x+_*.5,0,y.z,0,()=>{v.b(0,1.31,0,1,2.62,.165,ro,J),v.b(-_*.446,1.33,0,.075,2.56,.21,Ge);for(let E of[-1,1]){v.b(0,1.95,E*.092,.75,.55,.044,fi);for(let A=-2;A<=2;A++)v.b(A*.134,1.95,E*.126,.028,.48,.027,Ge);for(let A=0;A<4;A++)v.b(0,.43+A*.18,E*.086,.64,.053,.041,_e);v.b(-_*.31,1.19,E*.129,.053,.39,.067,io),v.b(-_*.215,1.57,E*.112,.195,.061,.041,16724763,j)}});let M=v.mesh(t);return M.position.y=no,n.add(M),{obj:M,s:_}});for(let[_,v]of xr.entries()){r.b(v.x,3.37,v.z,2.12,1.47,.3,_e),r.b(v.x,2.66,v.z,2.24,.16,.46,fi);for(let M of[-1,1]){let y=v.x+M*1.025;r.b(y,1.35,v.z,.129,2.7,.46,_e);for(let E=0;E<10;E++)r.b(y,.155+E*.18,v.z,.14,.083,.47,E%2?io:fi);r.b(y,2.3,v.z,.147,.315,.478,Sc,j)}s("access",v.x,3.03,v.z+.21*v.dir,2.24,.43,_?0:$n),s("door"+(1-_),v.x,3.03,v.z-.21*v.dir,2.12,.43,_?$n:0)}function c(_,v,M,y,E){r.frame(_,0,v,y,()=>{let A=E/2,P=2.04;function D(B,N,G=A){return[Math.cos(B*$n/14)*G,P+Math.sin(B*$n/14)*G,N]}for(let B=0;B<14;B++){let[N,G]=D(B+.5,0),U=y===ce&&B>=5&&B<9?Be.x-Be.r-_:M;r.panel(D(B,0),D(B+1,0),D(B+1,U),D(B,U),[-N,P-G,0],8409660,Ee)}r.b(0,.007,M/2,.72,.012,M,1653048,10);for(let B=0;B<M/.195-1;B++)r.b(0,.031,.092+B*.195,.76,.036,.041,_e);for(let B of[-1,1]){r.b(B*.399,.033,M/2,.052,.066,M,Ge),r.b(B*1.02,.008,M/2,.058,.012,M,io),r.b(B*(A-.073),.176,M/2,.151,.352,M,4475720,J);for(let N=0;N<3;N++){let G=B*(A-.169),U=B>0?.68+.364*N:1.4+.137*N,et=B>0?.239:.076;r.c(G,U,M/2,et,M,et,B>0?[Mc,_e,ro][N]:Ge,0,ce);for(let lt=.33;lt<M;lt+=1.58)r.c(G,U,lt,et+.05,.077,et+.05,_e,0,ce)}}let F=Math.ceil(M/2.35);for(let B=0;B<=F;B++){let N=y===ce&&B===F?Be.x-Be.r-_-.09:.12+(M-.24)*B/F;for(let G=0;G<14;G++)r.line(D(G,N,A-.05),D(G+1,N,A-.05),.143,_e,0,!0);for(let G of[-1,1])r.b(G*(A-.044),1.02,N,.125,2.04,.17,_e),r.b(G*(A-.088),.51,N,.18,.148,.235,Ge)}})}c(-20.12,4.9,4.1,0,3.2),c(-18,-4.5,3.5,0,3.2),c(-14,2.25,9.15,ce,3.3),o(-20.12,6.85,3.02,oa),o(-18,-2.73,3.02,oa),o(-20.9,3.35,3.37,oa,ce),o(-16.04,2.29,3.39,Sc,ce),o(-11.78,2.25,3.02,Sc,ce),o(-7.79,2.25,3.02,oa,ce),s("theatre",-18,2.73,-.914,2.2,.457),s("freight",-20.12,2.73,4.823,2.42,.462,$n),s("street",-14.098,2.71,2.25,2.36,.49,-ce),s("return",-13.9,2.71,2.25,2.34,.49,ce),s("way",-20.12,2.73,5.037,2.47,.452),s("left",-18,2.73,-1.104,2.28,.452,$n),s("pump",-23.94,3.38,1.92,3.65,.52,ce);for(let[_,v,M]of[[-18,-1,0],[-20.12,4.9,0],[-14,2.25,ce]])r.frame(_,0,v,M,()=>{r.b(0,3.32,0,3.19,1.57,.107,_e),r.b(0,2.51,0,3.18,.091,.18,io)});for(let _=0;_<4;_++)r.c(-19,3.55,1.07+_*.122,.073,9.78,.073,Ge,0,0,0,ce);for(let _=0;_<7;_++){let v=-23.52+_*1.5;r.b(v,3.46,1.25,.089,.081,.74,_e);for(let M of[.94,1.57])r.c(v,3.74,M,.028,.54,.028,Ge)}for(let _ of[3.85,4.34]){r.c(-19.15,3.05,_,.281,8.8,.281,_<4?ro:Mc,0,0,0,ce);for(let v=0;v<6;v++)r.c(-23+v*1.52,3.05,_,.355,.085,.355,Ge,0,0,0,ce)}function l(_,v,M){r.c(_,v,M-.094,.049,.29,.049,Ge,0,ce),r.ring(_,v,M,.411,.411,.144,r0);for(let y=0;y<3;y++)r.b(_,v,M,.323,.034,.032,r0,0,0,0,y*$n/3);r.c(_,v,M+.014,.084,.072,.084,Tm,0,ce)}function h(_,v,M){r.c(_,v,M,.312,.105,.312,fi,0,ce),r.c(_,v,M+.061,.264,.025,.264,Tm,0,ce),r.b(_-.017,v+.037,M+.081,.018,.159,.022,r0,0,0,0,.52);for(let y=-3;y<=3;y++)r.b(_+.108*Math.sin(y*.61),v+.108*Math.cos(y*.61),M+.079,.018,.024,.008,fi)}for(let[_,v]of[.62,3.31].entries())r.frame(-22.97,0,v,ce,()=>{r.b(0,.121,0,1.91,.242,1.89,_e),r.c(0,1.62,0,1.62,2.73,1.62,_?ro:Em),r.s(0,2.95,0,1.62,.53,1.62,_e);for(let M of[.34,.92,2.5,2.88])r.c(0,M,0,1.68,.078,1.68,Ge);r.c(0,3.54,0,.367,1.15,.367,Mc),r.c(0,.917,.81,.683,.173,.683,_e,0,ce),r.c(0,.917,.909,.544,.063,.544,fi,0,ce),l(0,.92,1.04),h(0,2.157,.822);for(let M of[-1,1]){r.c(M*.61,1.71,.635,.089,1.44,.089,Mc);for(let y of[1.02,2.37])r.c(M*.61,y,.651,.144,.096,.144,Ge)}}),s("no"+(_+1),-22.11,1.638,v,.768,.284,ce);r.frame(-20.78,0,-.22,0,()=>{r.b(0,1.21,0,1.95,2.42,1.4,_e),r.b(0,1.25,.708,1.71,2.07,.076,fi),r.b(0,.785,.75,1.26,.566,.064,16741151,11);for(let _=-4;_<=4;_++)r.b(_*.136,.793,.802,.045,.615,.054,_e);r.c(0,1.752,.754,.993,.165,.993,Ge,0,ce),r.c(0,1.752,.853,.892,.038,.892,fi,0,ce),r.c(0,3.14,0,.619,1.61,.619,_e);for(let _ of[2.47,2.68,3.62])r.c(0,_,0,.711,.091,.711,Ge);for(let _ of[-1,1])r.b(.841*_,1.241,.753,.053,2.12,.083,Mc)});let f=new Ot;for(let _=0;_<7;_++){let v=_*2*$n/7;f.b(.24*Math.cos(v),.24*Math.sin(v),0,.324,.135,.041,Ge,0,.29,0,v+.31)}f.c(0,0,.026,.159,.109,.159,io,0,ce);let u=f.mesh(t);u.position.set(-20.78,no+1.752,.687),n.add(u);for(let _=-3;_<=3;_++)r.b(-20.78+_*.117,1.752,.796,.019,.871,.021,_e);e(-20.78,no+.78,.715,2.15,16737826,.56),s("heat",-20.78,2.65,.461,1.73,.364);for(let[_,v]of[-16.98,-15.35].entries())r.frame(v,0,4.21,$n,()=>{r.b(0,.152,0,1.514,.305,1.276,_e),r.c(0,.769,0,.791,1.039,.791,Em,0,ce);for(let M=-3;M<=3;M++)r.c(0,.769,M*.124,.879,.054,.879,ro,0,ce);r.c(0,.769,.542,.719,.132,.719,Ge,0,ce),r.c(0,.769,.612,.594,.036,.594,_e,0,ce);for(let M=-2;M<=2;M++)r.b(0,.77+M*.089,.639,.417,.034,.013,fi);r.c(.516,1.981,.276,.24,2.164,.24,ro);for(let M of[1.19,1.46,2.613])r.c(.516,M,.276,.344,.08,.344,Ge);r.s(.516,.906,.27,.323,.341,.316,ro),l(.516,1.827,.54),h(.516,2.301,.441),r.b(-.504,1.098,.398,.209,.277,.139,fi),r.b(-.504,1.116,.473,.105,.103,.025,_?oa:Sc,j)});s("motor",-16.99,1.45,3.64,1.25,.23,$n),r.b(-15.16,1.28,-.52,2,2.56,.856,_e);for(let _ of[-1,1]){let v=-15.16+.488*_;r.b(v,1.34,-.086,.912,2.25,.085,6255471);for(let M=0;M<5;M++)r.b(v,.48+M*.073,-.028,.63,.038,.034,_e);r.b(v,1.84,-.04,.605,.42,.123,fi);for(let M=-1;M<=1;M++)r.c(v+M*.187,1.792,.039,.085,.065,.085,M===_?Sc:r0,M===_?j:0,ce);for(let M=0;M<3;M++)r.c(v+M*.123,3.29,-.462,.073,1.54,.073,Ge);r.b(v+.245,1.238,-.024,.061,.33,.06,fi)}s("panel",-15.16,2.253,.029,1.15,.241);let{x:p,z:x,r:b}=Be,m=-no,d=(_,v,M=!1)=>{let y=_*$n/12,E=Math.cos(y),A=Math.sin(y),P=M?b/Math.max(Math.abs(E),Math.abs(A)):.554;return[p+E*P,v,x+A*P]},g=3.44;for(let _ of[-1,1])r.b(p+_*(b+.104),g+.13,x,.21,.29,1.6,_e),r.b(p,g+.13,x+_*(b+.104),1.23,.29,.21,_e),r.b(p,g-.024,x+_*.68,1.11,.045,.057,oa,j);for(let _=0;_<24;_++)if(r.panel(d(_,g),d(_+1,g),d(_+1,g,!0),d(_,g,!0),[0,-1,0],Ge),r.panel(d(_,m),d(_+1,m),d(_+1,m,!0),d(_,m,!0),[0,1,0],_e),r.panel(d(_,m),d(_+1,m),d(_+1,g),d(_,g),[-Math.cos(_*$n/12),0,-Math.sin(_*$n/12)],_e),_%2===0){let[v,,M]=d(_,m,!0);r.c(v,.011+m,M,.059,.027,.059,Ge)}let w=new Ot;w.c(0,0,0,1.138,.08,1.138,_e),w.c(0,.044,0,1.032,.021,1.032,fi);for(let _=-4;_<=4;_++){let v=2*Math.sqrt(.234-_*_*.01);w.b(0,.062,_*.1,v,.017,.058,_===-3||_===3?io:_e)}for(let _ of[-1,1])w.b(.307*_,.077,0,.086,.018,.24,Ge);let S=w.mesh(t);n.add(S);for(let _ of[-1,1]){r.c(-5.122,2.18,x+_*.383,.083,4.35,.083,io);for(let v of[.32,1.86,3.54])r.b(-5,v,x+_*.383,.291,.101,.098,Ge)}for(let _=1;_<=13;_++)r.c(-5.137,_*.323,x,.063,.784,.063,Ge,0,ce);s("street",-7.06,2.755,x,2.05,.395,-ce);for(let _ of[-1,1])r.c(-7.06,3.19,x+_*.813,.026,.594,.026,_e);let T=r.mesh(t);return T.position.y=no,n.add(T),(_,v)=>{let M=_.sewer,y=M*M*(3-2*M);for(let{obj:E,s:A}of a)E.position.x=A*1.05*y,E.visible=M<1;u.rotation.z=-v*9.62,S.position.set(p,.012+.088*Math.min(1,_.cover*5),x-1.23*_.cover)}}var mn=-4.6+.15,Ze=Math.PI,gn=3293255,We=1316634,xn=10135718,s0=15979927,o0=2187876,Cm=8465716,a0=11938848,ds=14853191,Sf=8804151,c0=16767633;function Jy(n){let t=Tn(1024,2048),e={};[["rialto","R I A L T O","#722430"],["stock","\u2193   CELLAR   \u2022   RECEIVING","#183f40"],["door0","B1    BLOCK  UTILITIES","#1e3b45"],["door1","RIALTO    STORAGE","#782432"],["access","SEWER   /   M \u2013 04","#185953"],["out","\u2191   SERVICE  ALLEY","#1b554a"],["kernels","POPCORN   \u2022   KERNELS","#6a321c"],["syrup","FOUNTAIN   SYRUP","#103e4a"],["candy","CANDY    /    STOCK","#7e2532"],["reels","35 MM    \u2022    FILM VAULT","#183c43"],["repair","REWIND   &   REPAIR","#4b2921"],["corn","GOLDEN  POP","#ae521f"],["cola","MILL  COLA","#9b2625"],["orange","ORANGE","#d15a14"],["box","MALT  BITES","#7e2435"],["mint","MINTS","#177461"],["fruit","FRUIT  DROPS","#bf4c1b"],["feature","01   \u2022   BLACKOUT","#171d25"],["train","02   \u2022   LAST TRAIN","#183343"],["pump","PUMP  STATION    04","#154947"],["street","MERCER  ST.    \u2191","#175c47"],["theatre","\u2191    RIALTO","#842836"],["freight","\u2191    B1   /   FREIGHT","#94491b"],["heat","STEAM   \u2022   150 PSI","#843e20"],["motor","P \u2013 01   /   DUTY","#185468"],["panel","MCC \u2013 04","#914520"],["left","\u2190    MERCER  ST.","#185c47"],["way","MERCER  ST.    \u2192","#185c47"],["return","PUMP ROOM","#185953"],["no1","B \u2013 01","#842836"],["no2","B \u2013 02","#842836"],["optics","CAMERAS   /   OPTICS","#173e42"]].forEach(([s,o,a],c)=>{let l=c%2*512,h=Math.floor(c/2)*128;t.fillStyle=a,t.fillRect(l,h,512,128),t.fillStyle=t.strokeStyle="#ffdf9d",t.lineWidth=3,t.strokeRect(l+8,h+8,496,112),t.font="900 79px "+(c===0?"Georgia,serif":"Arial,sans-serif"),t.textAlign="center",t.textBaseline="middle",t.fillText(o,l+256,h+69,456),e[s]=[(l+2)/1024,1-(h+126)/2048,508/1024,124/2048]});let r=new en(t.canvas);return r.anisotropy=4,{uv:e,mat:new ye({vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,uniforms:{...n.uniforms,atlas:{value:r}}})}}function Rm(n,t,e){let{uv:i,mat:r}=Jy(t),s=new Ot,o=new Ot,a=ln(449);function c(b,m,d,g,w,S,T=0){s.b(m,d,g,w+.075,S+.066,.055,We,0,0,T),o.label(m+.032*Math.sin(T),d,g+.032*Math.cos(T),w,S,i[b],T)}function l(){n.add(s.mesh(t),o.mesh(r))}let h=[-1,1].map(b=>{let m=new Ot;m.b(0,0,-b*.595,3.91,.094,1.18,4543314,J);for(let g of[-1,1]){for(let w=0;w<5;w++)m.b(-1.77+w*.885,.059*g,-b*.587,.062,.046,1.08,gn);for(let w of[.065,1.121])m.b(0,.058*g,-b*w,3.96,.046,.069,We);m.b(0,.085*g,-b*1.04,3.93,.022,.08,ds);for(let w=0;w<16;w++)m.b(-1.8+w*.24,.101*g,-b*1.04,.092,.013,.086,We,0,0,.47)}for(let g of[-1.69,-.67,.67,1.69])m.b(g,.068,-b*.157,.151,.065,.338,We),m.c(g,.036,0,.136,.279,.136,xn,0,0,0,Ze/2);for(let g=0;g<19;g++)for(let w=0;w<4;w++)m.b(-1.77+g*.197,.052,-b*(.24+w*.194),.112,.014,.026,6911091,0,0,(w%2?1:-1)*.69);for(let g of[-1.51,-1.13])m.b(g,.115,-b*.835,.054,.143,.062,xn);m.b(-1.32,.19,-b*.835,.452,.058,.065,xn);let d=m.mesh(t);return d.position.set(-20.5,.253,bt.z+b*1.2),n.add(d),{obj:d,s:b}});s.b(-18.49,1.72,-16,.15,3.44,4.85,5585201,Ee),c("rialto",-18.62,2.22,-16,2.53,.548,-Ze/2),c("stock",-18.62,1.71,-16,2.23,.352,-Ze/2),s.b(-18.76,2.756,-16,.61,.15,2.88,gn),s.b(-18.91,2.66,-16,.19,.063,2.52,c0,j),e(-19.05,2.61,-16,3.43,16753221,.48);for(let b of[-1,1])s.b(-20.51,.173,-16+b*1.263,4.18,.128,.145,gn),s.c(-18.63,1.47,-16+b*1.477,.066,2.86,.066,xn),s.b(-18.73,1.115,-16+b*1.477,.203,.38,.224,We),s.b(-18.84,1.138,-16+b*1.477,.037,.111,.143,ds,j);s.b(-22.53,.149,-16,.138,.041,2.61,ds);for(let b=0;b<12;b++)s.b(-22.53,.174,-17.16+b*.21,.133,.012,.101,We,0,0,-.38);s.b(-22.596,mn/2,-16,.191,.15-mn,2.4,gn);for(let b of k0)s.b(b.x,.15+(b.bottom+b.h)/2,b.z,b.w,b.h-b.bottom,b.d,b.h===-4.6?8418664:4670528,J);for(let b of wa){let m=b.h- -4.6;s.b(b.x,mn+m/2,b.z,b.w,m,b.d,b.h===0?5856599:8605767,b.h===0?J:Ee)}for(let[b,m]of Hc.entries())s.b(m.x,.15+(m.h+m.bottom)/2,m.z,m.w+.001,m.h-m.bottom,m.d,6841437,J),s.b(m.x-m.w*.393,.154+m.h,m.z,.048,.02,2.37,b%4===0?ds:xn);for(let b of[-1,1]){let m=-16+b*1.096;s.line([-21.04,-.06,m],[-16.31,mn+.98,m],.067,xn);for(let d=6;d<25;d+=4){let g=Hc[d];s.b(g.x,g.h+.49,m,.142,.117,.179,We),s.b(g.x,g.h+.49,m-b*.096,.103,.079,.039,c0,j)}}let f=Am(n,t,e,c);c("out",-16.39,mn+3.018,-16,2.06,.406,Ze/2);for(let b of[-1,1])s.c(-16.39,mn+3.64,-16+b*.86,.026,.89,.026,gn);for(let b of[-18.12,-14.52,-11.43]){s.b(b,mn+4.011,-12,.197,.313,14.94,gn);for(let m of[-16.21,-8.03])if(!(b<-18&&m<-14)){s.b(b,mn+3.528,m,.53,.123,2.12,gn);for(let d of[-1,1])s.c(b,mn+3.823,m+d*.82,.032,.55,.032,We),s.b(b+d*.13,mn+3.449,m,.105,.065,1.99,b===-11.43?11991802:c0,j);e(b,mn+3.36,m,2.3,b===-11.43?7060419:16760674,.26)}}for(let b=0;b<3;b++){s.c(-14.82,mn+3.671,-12.6+b*.28,.131,10.33,.131,b===0?a0:gn,0,0,0,Ze/2);for(let m of[-18.3,-15,-11.7])s.c(m,mn+3.671,-12.6+b*.28,.173,.082,.173,xn,0,0,0,Ze/2)}for(let b of[-1,1])s.b(-14.24,mn+.009,-16+b*.972,4.12,.016,.049,ds),s.b(-14.85,mn+.009,-10.87+b*.804,3.45,.016,.046,14137720);function u(b,m,d,g,w){s.c(b,m,d,g*.935,.086,g*.935,We,0,Ze/2);for(let S of[-1,1]){s.c(b,m,d+S*.048,g,.019,g,w,0,Ze/2),s.c(b,m,d+S*.065,g*.21,.04,g*.21,gn,0,Ze/2);for(let T=0;T<6;T++){let _=T*Ze/3;s.c(b+Math.sin(_)*g*.303,m+Math.cos(_)*g*.303,d+S*.061,g*.211,.01,g*.211,We,0,Ze/2)}}s.c(b,m,d,g*.09,.197,g*.09,ds,0,Ze/2)}function p(b,m,d,g,w){s.frame(b,m,d,w,()=>{let S=g?.496:.332;s.b(0,.073,0,.695,.145,.444,gn),s.b(0,.345,0,.68,.465,.39,g?3559769:We),s.b(0,.356,.204,.557,.37,.037,g?gn:4667441);for(let T of[-1,1])s.line([T*.187,.48,0],[T*S*.568,.79,0],.068,gn),u(T*S*.568,.781,.047,S,g?xn:8881528),s.c(T*.159,.354,.241,.085,.059,.085,xn,0,Ze/2);for(let[T,_,v,M]of[[.404,.216,.165,We],[.51,.192,.089,ds],[.607,.229,.137,gn],[.679,.183,.03,2646125]])s.c(T,.374,0,_,v,_,M,0,0,0,Ze/2);for(let T=0;T<5;T++)s.b(-.244+T*.054,.46,.229,.023,.094,.021,We);s.c(-.218,.234,.246,.033,.03,.033,16758602,j,Ze/2)})}for(let b of ma){let v=function(M,y,E,A,P,D){o.frame(d,mn,g,T,()=>o.label(y,E,A,P,D,i[M]))};var x=v;let{kind:m,x:d,z:g,w,d:S}=b,T=m==="candy"?0:m==="kernels"||m==="syrup"?Ze/2:m==="reels"||m==="cameras"?-Ze/2:Ze,_=Math.abs(T)===Ze/2?S:w;s.frame(d,mn,g,T,()=>{if(["kernels","syrup","reels","candy"].includes(m)){for(let M of[-1,1])for(let y of[-1,1])s.b(M*(_/2-.053),1.454,y*.493,.095,2.908,.102,o0),s.b(M*(_/2-.053),.068,y*.493,.155,.137,.137,We);for(let M=0;M<4;M++){let y=.186+M*.818;if(s.b(0,y,0,_,.095,1,Sf,J),s.b(0,y,.501,_,.111,.062,gn),s.b(0,y,.54,_,.03,.012,ds),M===3)continue;let E=m==="candy"?6:m==="reels"?5:4,A=(_-.24)/E;for(let P=0;P<E;P++){let D=(P-(E-1)/2)*A;if(m==="kernels"){let F=(a()-.5)*.13;s.s(D,y+.363,0,A*.97,.711,.771,13609585,J,0,0,F),s.b(D,y+.649,0,A*.79,.11,.24,12686945,J,0,0,F),s.b(D,y+.712,0,A*.87,.037,.135,s0,0,0,0,F),v("corn",D,y+.36,.389,A*.68,.162)}else if(m==="syrup"){let F=(P+M)%2?Cm:10900764;s.c(D,y+.364,0,.536,.594,.536,F);for(let B of[.095,.584])s.c(D,y+B,0,.552,.036,.552,xn);s.c(D,y+.673,0,.449,.04,.449,We),s.c(D+.107,y+.719,.042,.11,.072,.11,s0),v((P+M)%2?"cola":"orange",D,y+.378,.271,.381,.159)}else if(m==="candy"){s.b(D,y+.314,-.197,A-.045,.485,.442,10974532,J);for(let F=0;F<2;F++){let B=[Cm,o0,11752998][(P+M)%3];s.b(D,y+.192+F*.3,.208,A-.055,.281,.542,B);for(let N of[-1,1])s.b(D+N*A*.394,y+.192+F*.3,.484,.041,.269,.013,s0);v(["box","mint","fruit"][(P+M)%3],D,y+.19+F*.3,.49,A*.64,.188)}}else if((P+M)%3===0)u(D,y+.421,.244,.68,M%2?11834198:xn);else for(let F=0;F<4+(P+M)%3;F++)s.c(D,y+.101+F*.112,0,.681,.097,.681,F%3===0?4675417:8685959),s.c(D,y+.139+F*.112,0,.7,.023,.7,xn),s.b(D,y+.099+F*.112,.342,.222,.052,.018,s0)}}s.b(0,2.785,.479,_*.82,.357,.119,We),v(m,0,2.785,.544,_*.8,.331)}else if(m==="toolbox"){for(let M of[-1,1])for(let y of[-1,1])s.c(.398*M,.082,y*.317,.145,.079,.145,We,0,Ze/2);s.b(0,.669,0,1.047,1.053,.778,a0);for(let M=0;M<6;M++)s.b(0,.261+.154*M,.407,.944,.134,.072,9314841),s.b(0,.309+.154*M,.455,.847,.03,.041,xn);s.b(0,1.213,0,1.087,.076,.847,We)}else if(m==="workbench"){for(let M of[-1,1])for(let y of[-1,1])s.b(M*1.811,.479,y*.458,.111,.962,.112,gn);s.b(0,.261,0,3.77,.064,1.035,Sf),s.b(0,.965,0,3.91,.14,1.19,11566412,J),s.b(0,1.642,-.532,3.82,1.29,.089,6702128,J);for(let M=0;M<7;M++)for(let y=0;y<21;y++)s.b(-1.73+y*.17,1.164+M*.156,-.479,.024,.025,.013,We);for(let M=0;M<5;M++){let y=-1.676+M*.221;s.b(y,1.68,-.43,.054,.488-M*.039,.058,xn),s.ring(y,1.947-M*.021,-.424,.152,.152,.149,xn),s.b(y,1.461,-.407,.071,.207,.071,M%2?We:a0)}s.b(0,2.316,-.296,3.827,.108,.59,gn),s.b(0,2.237,-.102,3.52,.06,.077,c0,j),s.b(.615,1.131,.136,1.45,.162,.618,o0);for(let M of[-1,1])s.b(.611+M*.42,1.45,.011,.099,.651,.113,gn),u(.611+M*.42,1.63,.138,.632,xn);s.b(-1.257,1.199,.087,.79,.319,.406,a0),s.b(-1.257,1.36,.087,.802,.051,.449,We),s.b(-1.257,1.254,.306,.126,.121,.037,xn);for(let M of[-1,1])s.b(-1.257+M*.16,1.443,.09,.045,.117,.04,We);s.b(-1.257,1.502,.09,.361,.042,.045,We);for(let M=0;M<3;M++)s.c(-.409,1.084+M*.092,.126,.581,.085,.581,xn)}else if(m==="cartons")for(let M of[-1,1])for(let y=0;y<2;y++)s.b(M*.402,.296+y*.584,0,.791,.58,1.152,10052146,J),s.b(M*.402,.309+y*.584,0,.126,.594,1.165,14200173);else{for(let M of[-1,1])for(let y of[-1,1])s.b(M*1.288,.496,y*.42,.126,.994,.131,gn);s.b(0,.917,0,_-.02,.143,1.057,Sf,J),s.b(0,.34,0,_-.05,.091,1.04,gn);for(let M of[-1,1]){p(M*.731,.991,0,m==="projector",M>0?-.33:.24);for(let y=0;y<3;y++)s.c(M*.756,.439+y*.119,0,.735,.106,.735,y===1?o0:xn);v(m==="cameras"?"optics":M>0?"feature":"train",M*.738,.912,.537,1.04,.13)}}}),m==="workbench"&&(c("repair",d,mn+2.774,-4.594,2.89,.438,Ze),e(d,mn+2.18,g,1.87,16758361,.38))}return l(),(b,m)=>{f(b,m);let d=b.hatchProgress;for(let{s:g,obj:w}of h)w.rotation.x=g*(Ze/2)*d*d*(3-2*d)}}var je=Math.PI,ee=13210699,l0=16767650,Ci=2235168,hr=5383462,ps=9969717,h0=5642026,wc=1260608,Pm=15191456,jy=9728354,Tc=16732715,ms=16769956;function Qy(n){let t=Tn(2048,1536),e={},i="#ffe2a3",r="#241b21",s="#13343a",o="#74142a";function a(f,u,p,x,b,m,d){t.save(),t.translate(u,p),t.fillStyle=m,t.fillRect(0,0,x,b),t.beginPath(),t.rect(0,0,x,b),t.clip(),d(),t.restore(),e[f]=[(u+2)/2048,1-(p+b-2)/1536,(x-4)/2048,(b-4)/1536]}function c(f,u,p,x,b,m=i,d="sans-serif"){t.fillStyle=m,t.textAlign="center",t.textBaseline="middle",t.font="900 "+x+"px "+d,t.fillText(f,u,p,b)}function l(f,u,p,x,b=20){t.strokeStyle=x,t.lineWidth=4;for(let m=0;m<=b;m++){let d=m*je/b;t.beginPath(),t.moveTo(f,u),t.lineTo(f+p*Math.cos(d),u-p*Math.sin(d)),t.stroke()}}a("name",0,0,1536,256,o,()=>{l(768,260,805,"#9f2935",44);for(let f of[-1,1])for(let u=0;u<4;u++)t.fillStyle="#fc9c48",t.fillRect(768+f*(536+23*u),54+u*19,f*(201-u*23),7);for(let[f,u]of Array.from("RIALTO").entries())c(u,343+f*170,148,237,168,r),c(u,343+f*170,138,237,168,"#fff0ba")}),a("bill",0,256,1536,256,"#ffdd96",()=>{t.fillStyle="#cea86a";for(let f=0;f<6;f++)t.fillRect(0,8+f*48,1536,2);c("\u2605    M I D N I G H T   S H O W    \u2605",768,62,67,1390,o),c("T H E   B L A C K O U T",768,172,115,1440,r)}),["C O N C E S S I O N S","A U D I T O R I U M","\u2191    AUDITORIUM    \u2022    3","\u2190   CONCESSIONS   \u2192","R I A L T O","L O C K E D","P O P C O R N","M I L L H A V E N   \u2022   1 9 2 8"].forEach((f,u)=>{a("tag"+u,u%2*768,512+128*Math.floor(u/2),768,128,u===5||u===6?o:s,()=>{t.strokeStyle="#c58c4b",t.lineWidth=4,t.strokeRect(9,8,750,111),c(f,384,68,84,696)})});for(let f=0;f<2;f++)a("poster"+f,1536,f*768,512,768,f?"#182b3e":"#4c0d24",()=>{let u=f?"#69c9bf":"#ff8541";l(256,500,560,f?"#245164":"#781930",25),t.fillStyle=u,t.beginPath(),t.arc(256,276,162,0,2*je),t.fill(),t.fillStyle="#10151e";for(let p=0;p<16;p++){let x=500-(p*103+47)%182;t.fillRect(p*33,x,35,540-x);for(let b=0;b<4;b++)t.fillStyle=u,t.fillRect(8+p*33,x+9+b*23,6,10),t.fillStyle="#10151e"}if(t.fillRect(0,524,512,256),f)t.beginPath(),t.arc(219,253,127,0,je*2),t.fill(),t.fillRect(256,171,7,243);else{t.fillStyle=i,t.beginPath();for(let[p,x]of[[290,109],[143,326],[231,312],[181,461],[355,244],[265,260]])t.lineTo(p,x);t.fill()}c("R I A L T O    P I C T U R E S",256,50,26,434),c(f?"LAST TRAIN":"BLACKOUT",256,600,87,462,i,"serif"),c(f?"T O    M I L L H A V E N":"A   C I T Y   I N   D A R K N E S S",256,670,27,420,u),t.strokeStyle=i,t.lineWidth=5,t.strokeRect(15,15,482,738)});a("menu",0,1024,1024,512,r,()=>{for(let[f,u]of["BUTTERED POPCORN","SODA  /  LARGE","CHOCOLATE MALTS","CANDY BOX"].entries())c(u,364,89+f*111,63,674),c(["25\xA2","15\xA2","35\xA2","10\xA2"][f],864,89+f*111,79,200,"#ffac55")}),a("crest",1024,1024,512,512,o,()=>{l(256,421,370,"#ca7943",26),t.fillStyle=r,t.beginPath(),t.arc(256,261,172,0,je*2),t.fill(),c("R",249,276,301,316,i,"serif"),t.strokeStyle=i,t.lineWidth=6,t.strokeRect(9,9,494,494)});let h=new en(t.canvas);return h.anisotropy=4,{uv:e,mat:new ye({vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,uniforms:{...n.uniforms,atlas:{value:h}}})}}function Im(n,t,e){let{mat:i,uv:r}=Qy(t),s=new Ot,o=new Ot;function a(u,p,x,b,m,d,g=0){s.frame(u,p,x,g,()=>{s.b(0,0,-.041,b+.086,m+.086,.076,ee),s.b(0,0,.002,b+.028,m+.028,.031,Ci)}),o.label(u+Math.sin(g)*.022,p,x+Math.cos(g)*.022,b,m,r[d],g)}s.frame(-10.35,0,-12,je/2,()=>{s.b(0,10.54,0,14,13.96,.4,6505531,J),s.b(0,9.49,.23,11.94,10.58,.18,wc);for(let u of[-1,1]){s.b(u*4.45,1.7,.21,5.09,3.39,.36,wc);for(let p of[2.25,4.53,6.62]){s.b(u*p,1.58,.53,.38,3.14,.54,Ci);for(let x of[-1,1])s.b(u*p+.123*x,1.67,.815,.037,2.61,.044,ee);for(let x of[.32,2.83])s.b(u*p,x,.57,.49,.16,.61,ee)}for(let p of[3.38,5.57])s.b(u*p,1.69,.48,1.78,2.62,.16,Ci);for(let p=0;p<4;p++){let x=u*(6.51-p*.55),b=10.09-p*.74;s.b(x,4.2+b/2,.36,.49,b,.46,p%2?8409403:12157521,J),s.b(x,4.4+b/2,.605,.056,b-.54,.036,p%2?Tc:ee,p%2?j:0)}for(let p=0;p<6;p++){let x=8.39+p*.4;s.line([0,5.1,.37],[u*4.55,x,.37],.055,ee,0,!0)}}for(let u=0;u<5;u++){let p=13.97-u*1.95;s.b(0,14.18+u*.72,.25,p,.73,.61,9789502,J),s.b(0,14.5+u*.72,.57,p,.085,.105,ee)}s.b(0,11.16,1.02,.68,7.5,1.68,h0);for(let u of[-1,1])for(let p of[.32,1.78])s.b(u*.364,11.16,p,.072,7.46,.053,Tc,j);for(let u of[7.46,14.88])s.b(0,u,1.05,.92,.15,1.83,ee);s.b(0,11.18,1.88,.1,7.41,.1,Tc,j),s.b(0,3.58,1.53,13.61,1.05,2.61,h0),s.b(0,4.155,1.42,14,.11,2.84,6444372,J);for(let u of[3.01,3.13,4.045,4.145])s.b(0,u,1.52,13.82,.056,2.77,ee),s.b(0,u,2.92,13.84,.043,.046,Tc,j);for(let u of[-1,1]){for(let p=0;p<4;p++)s.b(u*(4.96+.22*p),3.57,2.9,.11,.48-p*.06,.08,ms,j);for(let p=0;p<10;p++)s.b(u*(6.65-p*.145),3.56,2.92,.062,.81,.09,ee)}for(let u=0;u<52;u++){let p=(u-25.5)*.26;for(let x of[3.195,3.978])s.s(p,x,2.947,.075,.075,.064,ms,j);if(u%2===0)for(let x of[.94,1.65,2.36])s.b(p,3.033,x,.126,.043,.13,ms,j)}}),a(-9.62,6.05,-12,8.62,1.53,"name",je/2),a(-7.432,3.585,-12,9.19,.677,"bill",je/2);for(let u of[-1,1]){for(let p=0;p<6;p++){let x=r.name;o.label(-9.3,14.14-1.18*p,-12+u*.348,1.07,1.065,[x[0]+(p*170+258)/2048,x[1],170/2048,x[3]],u<0?je:0)}for(let[p,x]of[3.38,5.57].entries())a(-9.74,1.62,-12+u*x,1.35,2.11,"poster"+(u<0?1-p:p),je/2);e(-7.37,3.5,-12+u*4.4,3.55,16737321,.39),e(-9.38,5.94,-12+u*3.33,3.11,16729380,.42)}s.b(-14.24,5.69,-18.99,8.48,11.12,.17,hr),s.b(-14.24,7.5,-5.08,8.48,7.97,.2,hr),s.b(-14.24,11.19,-12,8.48,.16,14,jy,J);for(let u of[-18.35,-10.44])s.b(u,5.64,-16.45,.22,11.16,5.1,hr),s.b(u,7.51,-9.54,.22,7.52,8.78,hr);for(let u of Fr)s.b(u.x,.15+(u.bottom+u.h)/2,u.z,u.w,u.h-u.bottom,u.d,Ci,J),s.b(u.x,.156+u.h,u.z,u.w,.012,u.d,h0,At);s.b(-14.25,3.9,-13.88,7.76,.55,.13,hr);for(let u of[-1,1])s.b(-14.25+u*2.855,2.12,-13.95,2.47,4.16,.13,hr),a(-14.25+u*2.88,1.79,-13.85,1.04,1.61,"poster"+(u>0?1:0));for(let u of da){let p=.15+u.h;s.b(u.x,p-(u.h-u.bottom)/2,u.z,u.w,u.h-u.bottom,u.d+.002,hr),s.b(u.x,p-.075,u.z,u.w-.26,.174,u.d+.01,ps,At),s.b(u.x,p+.018,u.z+(u.x===-14.25?1:-1)*u.d*.43,u.w-.19,.022,.038,ee);for(let x of[-1,1])s.b(u.x+x*(u.w*.5-.25),p+.017,u.z,.045,.012,u.d,l0)}function c(u,p,x,b,m,d,g){for(let w=0;w<=g;w++){let S=w/g,T=u+(b-u)*S,_=p+(m-p)*S,v=.15+x+(d-x)*S,M=w===0||w===g;s.c(T,v+.48,_,M?.116:.043,1,.043+(M?.073:0),ee),M?(s.c(T,v+.15,_,.218,.3,.218,Ci),s.s(T,v+1.09,_,.185,.185,.185,l0)):s.c(T,v+.48,_,.089,.138,.089,ee)}for(let w of[.18,.96])s.line([u,.15+x+w,p],[b,.15+d+w,m],w>.5?.088:.048,ee)}for(let[u,p]of uo.entries()){let x=u===1?p.x2-.075:p.x1+.075;c(x,p.start,p.low,x,p.end,p.high,p.n),(u===0||u===3)&&c(p.x2-.075,p.start,p.low,p.x2-.075,p.end,p.high,p.n)}c(-15.85,-13.83,4.06,-12.65,-13.83,4.06,13),c(-16,-11.75,7.5,-16,-6.95,7.5,18);for(let u of[-15.85,-12.65]){for(let p of da.filter(x=>x.bottom===2.03&&Math.abs(x.x-u)<1.3))s.b(u,.15+p.h/2,p.z,.124,p.h,p.d,hr);s.line([u,4.21,-13.9],[u,2.18,-17.05],.14,ee)}for(let u=-10;u<=10;u++){let p=.149*u;s.line([-14.25,4.09,-18.82],[-14.25+Math.sin(p)*3.58,4.09+Math.cos(p)*3.58,-18.82],u%2?.046:.088,ee,0,!0)}a(-14.25,4.91,-18.66,1.48,1.48,"crest"),a(-14.25,3.56,-18.66,3.39,.52,"tag3");for(let u of[-1,1]){let p=-14.25+3.02*u;for(let x of[-1,0,1])s.b(p+x*.164,4.67,-18.64,.126,x?2.16:2.85,.16,x?ee:ms,x?0:j),s.b(p+x*.164,4.67,-18.55,.051,x?1.47:2.09,.028,ms,j);e(p,4.69,-18.38,2.85,16756295,.53)}function l(u,p,x,b,m){s.c(u,(b+p)/2,x,.055,b-p,.055,ee);for(let d=0;d<3;d++){let g=m*(1-d*.22),w=p-d*.12;s.c(u,w,x,g,.115,g,ms,j),s.c(u,w+.062,x,g+.065,.043,g+.065,ee)}e(u,p-.18,x,m*2.47,16757073,.36)}l(-14.25,7.93,-15.55,11.1,1.44),l(-14,7.08,-8.02,7.41,.84),l(-13.35,10.52,-8.89,11.1,1.16);for(let[u,p]of[[-18.23,1],[-10.56,-1]]){for(let x=-18.52;x<-5.4;x+=1.61){s.b(u,7.48,x,.089,7.09,.094,ee);for(let b of[6.18,9.33])s.b(u+p*.049,b,x,.11,.84,.18,Ci),s.b(u+p*.119,b,x,.083,.58,.123,ms,j)}for(let x of[4.38,5.12,7.35,7.82,8.66,10.96])s.b(u,x,-12,.1,.074,13.67,ee)}let h=4.06+.15;s.frame(-11.38,h,-8.015,-je/2,()=>{s.b(0,.56,.59,5.58,1.12,.82,wc);for(let u=-14;u<=14;u++)s.b(u*.186,.51,1.01,.037,.84,.036,ee);for(let u of[.11,.98,1.095])s.b(0,u,.62,5.58,.05,.89,ee);s.b(0,1.17,.56,5.6,.13,1.14,Pm,J),s.b(0,1.975,-.65,5.68,2.46,.22,wc);for(let u of[1.27,1.76,2.25])s.b(0,u,-.42,5.6,.055,.39,ee);for(let u of[-1,1])for(let p=0;p<8;p++){let x=u*(1.14+p*.188);for(let b of[1.3,1.79])s.c(x,b+.129,-.42,.112,.254,.112,p%2?9844511:1860949),s.c(x,b+.171,-.42,.115,.071,.115,l0),s.c(x,b+.292,-.42,.058,.092,.058,ee)}s.b(0,2.93,.34,5.6,.45,1.54,ps);for(let u=0;u<28;u++)s.b(-2.7+u*.2,2.7,1.07,.078,.045,.076,ms,j);s.b(-1.93,1.36,.58,1.02,.25,.74,ps),s.b(-1.93,2.36,.58,1.02,.24,.74,ps);for(let u of[-1,1])for(let p of[-1,1])s.b(-1.93+u*.47,1.85,.58+p*.32,.052,.87,.053,ee);s.c(-1.93,2.12,.58,.48,.233,.46,Ci),s.b(-1.93,1.549,.58,.91,.132,.613,15840854);for(let u=0;u<36;u++)s.s(-2.31+u%8*.107,1.623+.054*Math.sin(u*1.6),.34+u%5*.12,.136,.153,.13,u%3?16762702:16772019);for(let u=0;u<3;u++){s.b(.1,1.26+u*.146,.82-u*.131,1.76,.072,.295,Ci);for(let p=0;p<7;p++){let x=-.62+p*.238;s.b(x,1.321+u*.146,.82-u*.131,.202,.069,.206,[12396063,2069895,16160556][(u+p)%3]),s.b(x,1.36+u*.146,.82-u*.131,.065,.012,.18,l0)}}s.b(1.88,1.71,.32,1.18,.96,.42,Ci),s.b(1.88,2.03,.54,1.136,.257,.062,ps);for(let u=0;u<4;u++)s.b(1.5+u*.25,1.85,.625,.181,.157,.18,u%2?wc:11354149),s.c(1.5+u*.25,1.74,.636,.057,.114,.061,Ci),s.c(1.5+u*.25,1.42,.765,.158,.346,.158,Pm),s.c(1.5+u*.25,1.42,.765,.16,.165,.16,ps)}),a(-12.52,h+2.944,-8.015,4.04,.42,"tag0",-je/2),a(-10.906,h+1.83,-8.015,2.11,1.05,"menu",-je/2),a(-12.35,h+2.36,-9.945,.938,.176,"tag6",-je/2),a(-14.17,h+1.85,-5.24,2.67,.88,"tag4",je),a(-17.07,8.85,-5.24,1.99,.43,"tag2",je);for(let u of[-1,1])s.b(-14.25+u*1.395,4.594,-13.97,.106,.89,.091,ee);a(-14.25,4.584,-13.98,2.72,.41,"tag3",je),a(-14.25,4.584,-13.7,2.72,.41,"tag4"),a(-17.07,7.97,-11.797,1.94,.41,"tag2"),s.b(-17.07,7.98,-11.88,2.14,.61,.12,hr);for(let u of[-17.78,-16.42])s.c(u,9.68,-11.88,.045,2.86,.045,ee);a(-13.31,9.22,-12.017,2.22,.46,"tag4",je);for(let u of[-2,-1,0,1,2])s.b(-13.31+u*1.06,9.37,-11.99,.051,3.42,.035,ee);s.b(-13.31,7.73,-11.99,5.48,.113,.046,ee);let f=7.5+.15;s.b(-13.31,f+1.76,-11.86,5.53,3.53,.215,h0),s.b(-13.31,f+.016,-9.11,4.99,.026,4.33,ps,At);for(let u of[-1,1]){s.b(-13.31+u*2.38,f+.034,-9.11,.034,.021,4.2,ee),s.b(-13.31,f+.034,-9.11+u*2.06,4.76,.021,.04,ee);let p=-13.31+u*1.19;s.b(p,f+1.27,-11.719,2.18,2.54,.11,ee);for(let x of[-1,1]){let b=p+x*.521;s.b(b,f+1.258,-11.65,1.022,2.453,.11,hr),s.b(b,f+1.285,-11.59,.847,2.194,.019,ps,At),s.b(b,f+.222,-11.57,.951,.278,.049,ee),s.c(b,f+1.863,-11.559,.535,.055,.535,ee,0,je/2),s.c(b,f+1.863,-11.518,.444,.034,.444,Ci,pn,je/2),s.b(b-x*.32,f+1.039,-11.478,.047,.644,.086,ee);for(let m of[.76,1.32])s.b(b-x*.32,f+m,-11.532,.062,.071,.139,ee)}a(p,f+1.42,-11.442,.726,.183,"tag5"),s.b(p,f+1.04,-11.41,.665,.095,.083,Ci),s.b(p,f+.987,-11.352,.17,.208,.088,ee),s.b(p,f+2.612,-11.624,.307,.04,.064,Tc,j)}a(-13.31,f+2.96,-11.555,3.49,.499,"tag1"),a(-13.68,9.36,-5.25,3.11,.52,"tag7",je);for(let u of[-1,1])a(-10.67,9.36,-8.46+1.48*u,1.24,1.87,"poster"+(u>0?1:0),-je/2);n.add(s.mesh(t),o.mesh(i))}var aa=Math.PI,Ri=4739418,bn=1317667,t_=14000963,gs=16757818,Dm=16379592,Lm=1722706,e_=8912877,Um=12074532,wf=.15;function Nm(n,t){for(let s of Is){let o=new Ot,a=s.side;for(let c of $i.filter(l=>l.tower===s)){let{high:l,low:h,hole:f,plane:u,dir:p}=c,x=l.h+wf,b=h.h+wf;for(let v of bo.get(l)){let{x:M,z:y,w:E,d:A}=v;o.b(M,x-.092,y,E,.127,A,2304304);let P=Math.ceil(A/.145);for(let D=0;D<P;D++)o.b(M,x-.016,y+(D+.5-P/2)*A/P,E,.032,.039,Ri)}let{x:m,z:d,w:g,d:w}=l,S=a*(Sn+.035);o.b(S,x-.077,d,.1,.17,w,bn),o.b(S,x+.988,d,.076,.071,w,Ri),o.b(S,x+.394,d,.047,.044,w,3554370);for(let v=-12;v<=12;v++){let M=v%6===0;o.b(S,x+.48,d+v*.239,M?.065:.033,.984,M?.062:.033,M?Ri:3554370),M&&o.b(S,x+.084,d+v*.239,.094,.16,.084,bn)}for(let v of[-1,1]){let M=d+v*(w/2-.042);o.b(m,x-.089,M,g,.19,.093,bn),o.b(m,x+.987,M,g,.066,.071,Ri),o.b(m,x+.396,M,g,.04,.04,3554370);for(let y=1;y<11;y++)o.b(a*(Sn+y*.236),x+.477,M,.042,1,.047,3554370);o.line([S,x-.138,M],[a*10.31,x-.958,M],.079,3554370,0,!0),o.b(a*10.26,x-.9,M,.129,.33,.18,bn)}let T=x-b;for(let v of[-1,1]){let M=c.x+v*.465;o.b(M,b+T*.5+.404,u,.061,T+.808,.09,Ri),o.b(M,b+T*.5,u-p*.051,.049,T,.012,6844537);for(let E of[b+.13,x-.123,x+.765])o.b(M,E,u,.096,.11,.127,bn);o.b(M,x+.62,u,.071,.22,.097,9929315);let y=f.x+v*f.w*.5;o.b(y,x-.066,f.z,.054,.152,f.d,3554370),o.b(y,x+.861,f.z,.056,.059,f.d,6844537),o.b(y,x+.431,f.z,.042,.037,f.d,3554370);for(let E of[-1,1])o.b(y,x+.435,f.z+E*(f.d-.05)/2,.062,.872,.057,Ri);o.line([M,x+.78,u],[y,x+.858,u],.053,Ri,0,!0),o.b(y,x+.705,f.z-p*(f.d-.05)/2,.065,.122,.063,9929315)}let _=Math.round(T/.3);for(let v=1;v<=_;v++){let M=b+v*T/_;o.b(c.x,M,u,.914,.054,.073,6844537),o.b(c.x,M+.029,u,.754,.009,.07,10656905)}o.b(c.x,x-.062,f.z-p*f.d/2,f.w,.135,.055,9929315)}n.add(o.mesh(t))}}function zm(n,t,e,i,r){let s=Tt+wf,o=s+2.8,a=gs,c=8869425;n.b(0,(i+s)/2,-4.08,14,s-i,8.16,r,Ee),n.b(0,(o+e)/2,-4.08,14,e-o,8.16,r,Ee);for(let l of[-1,1]){n.b(l*5.48,s+1.4,-4.08,3.04,2.8,8.16,r,Ee),n.b(l*2.62,s+1.4,-.06,2.69,2.8,.14,r,Ee),n.b(l*1.28,s+1.39,.055,.117,2.78,.29,bn),n.b(l*1.25,s+1.39,.214,.048,2.78,.037,a,j),n.b(l*2.64,s+1.4,-.142,2.66,2.8,.06,6776930,J),n.b(l*2.64,s+1.41,-.18,1.44,1.59,.075,bn);for(let h=-4;h<=4;h++)n.b(l*2.64,s+1.5+h*.16,-.23,1.38,.11,.055,Ri,0,.38)}n.b(0,s+1.4,-6.82,8,2.8,2.61,4409669,J),n.b(0,s-.017,-2.66,7.96,.038,5.62,6309685,J),n.b(0,s+2.77,-2.66,7.96,.09,5.65,8291199,J),n.b(0,s+2.6,.108,2.62,.41,.207,bn),n.label(0,s+2.61,.226,2.39,.338,t.dispatch),n.b(0,s+2.48,-.128,1.2,.36,.14,bn),n.label(0,s+2.48,-.21,1.06,.279,t.exit,aa);for(let l of[-1,1]){n.b(l*3.526,s+1.18,-2.98,.818,2.36,3.92,bn);for(let f=0;f<5;f++){let u=-1.41-.775*f;n.b(l*3.48,s+1.18,u,.75,2.28,.737,f===1?3428948:5138021);for(let p of[1.88,1.98,2.08,.26,.36])n.b(l*3.087,s+p,u,.036,.036,.43,bn);n.b(l*3.07,s+1.16,u+.25,.065,.25,.061,t_),n.b(l*3.088,s+1.646,u,.028,.1,.217,13354670)}let h=l===1?-4.1:-1.44;n.b(0,s+2.66,h,2.41,.096,.35,bn);for(let f of[-1,1])n.b(0,s+2.6,h+f*.083,2.21,.05,.046,Dm,j)}n.b(0,s+.5,-4.998,4.55,1,.99,c,J),n.b(0,s+1,-4.98,4.69,.091,1.11,12430733,J),n.b(0,s+1.93,-5.452,3.15,1.11,.11,bn),n.label(0,s+2.08,-5.389,2.71,.56,t.power);for(let l=-3;l<=3;l++)n.b(l*.608,s+.51,-4.486,.58,.78,.041,Ri),n.b(l*.608,s+.802,-4.45,.24,.054,.092,10593184);for(let l of[-1,1]){n.b(1.45*l,s+1.31,-4.931,.91,.51,.68,bn),n.b(1.45*l,s+1.32,-4.576,.72,.29,.055,c);for(let h=-2;h<=2;h++)n.b(1.45*l+h*.11,s+1.31,-4.54,.061,h%2?.11:.19,.035,a,j)}n.b(0,s+1.059,-4.76,.721,.034,.51,bn)}function Fm(n,t){for(let e of[-1,1]){n.b(1.193*e,1.895,-1.845,.059,.89,1.74,Lm),n.label(e*1.228,1.99,-1.845,1.69,.426,t.power,e*aa/2),n.b(e*1.231,1.615,-1.845,.025,.066,1.69,gs,j),n.b(e*1.194,.99,-.52,.079,.414,4.13,Lm);for(let i=0;i<3;i++){let r=-2.416+i*.592;n.b(e*1.237,1.196,r,.069,.483,.555,11974310),n.b(e*1.28,1.297,r,.024,.07,.18,bn)}n.label(e*1.225,1.062,.49,.58,.36,t.unit,e*aa/2);for(let i=0;i<4;i++)n.b(e*(.15+i*.259),1.113,-2.791,.184,.62,.04,i%2?Um:gs,0,0,0,e*.57);n.b(.89*e,2.428,.77,.23,.174,.324,gs,j),n.b(.63*e,2.42,1.02,.177,.062,.063,Dm,j)}n.b(0,2.345,.883,2.04,.08,.468,bn),n.b(0,2.462,.95,1.42,.138,.16,gs,j),n.label(0,1.522,1.275,.93,.237,t.power);for(let e of[-2.38,-1.11,.43])n.b(0,2.666,e,2.21,.067,.081,Ri);for(let e of[-1,1])n.b(.834+.23*e,2.726,-.938,.072,.122,3.722,12742691);for(let e=0;e<12;e++)n.b(.834,2.726,-2.61+.3*e,.453,.048,.055,12174008);n.b(0,1.756,-2.804,1.58,1.36,.132,bn),n.label(0,2.275,-2.88,1.279,.222,t.power,aa);for(let e=-2;e<=2;e++){n.c(e*.234,1.664,-2.883,.174,.657,.173,Ri);for(let i of[1.47,1.86])n.c(e*.234,i,-2.883,.176,.093,.176,e_,j)}}function Om(n,t,e){let i=new Ot;i.ring(0,.126,0,.303,.303,.47,gs,j),i.b(0,-.123,0,.056,.311,.039,gs,j);for(let o of[-.234,-.146])i.b(.047,o,0,.103,.044,.038,gs,j);i.b(-.139,-.088,0,.161,.223,.043,Um,0,0,0,-.28);let r=i.mesh(t);r.position.set(-14.92,5.714,yr.z),n.add(r),i=new Ot,i.b(0,0,0,1.428,.981,.061,Ri);for(let o=-5;o<=5;o++)i.b(0,.083*o,-.037,1.392,.021,.034,8486770);i.b(0,0,-.078,.78,.44,.05,bn),i.label(0,.04,-.11,.684,.309,e.live,aa),i.b(0,-.179,-.112,.612,.033,.036,16737070,j);let s=i.mesh(t);return s.position.set(Kn.x,1.668,Kn.z-.172),n.add(s),o=>{r.visible=o.task==="search",r.position.y=5.725+.062*Math.sin(o.time*2.83),r.rotation.y=aa*.5+.7*Math.sin(o.time*1.83);let a=o.task==="open"?Math.max(0,Math.min(1,(o.notice-2.76)/.64)):1;s.scale.y=a,s.position.y=1.668+.49*(1-a),s.visible=a>.005}}var Dr=Math.PI,En=2106666,n_=8489614,i_=1185563;function ca(n,t,e,i){let r=e?1252127:1517107,s=e?5524809:n_,o=e?J:0,a=[0,0,1],c=[0,1,0],l=[[-2.262,.786,.916],[-2.19,.92,.981],[-1.942,.975,1.012],[-1.45,1.001,1.022],[-.61,1.018,1.021],[.76,.961,1.02],[1.235,.941,1.016],[1.97,.843,.995],[2.2,.771,.931],[2.255,.66,.843]];for(let h=1;h<l.length;h++){let[f,u,p]=l[h-1],[x,b,m]=l[h];n.panel([-.79,u,f],[.79,u,f],[.79,b,x],[-.79,b,x],c,t,o);for(let d of[-1,1]){let g=[d,.5,0];n.panel([.79*d,u,f],[d*p,u-.079,f],[d*m,b-.079,x],[.79*d,b,x],g,t,o),n.panel([d*p,u-.079,f],[d*p,.642,f],[d*m,.642,x],[d*m,b-.079,x],g,t,o),n.panel([d*p,.642,f],[d*p*.955,.305,f],[d*m*.955,.305,x],[d*m,.642,x],g,t,o),n.line([d*p,.648,f],[d*m,.648,x],.024,En,0,!0)}}n.b(0,.44,0,1.74,.43,4.44,En),n.b(0,.547,-2.231,1.803,.494,.081,t,o),n.b(0,.507,2.234,1.696,.34,.084,t,o),n.b(0,.333,0,1.99,.116,2.071,t,o),n.panel([-.946,.981,-1.552],[.946,.981,-1.552],[.787,1.512,-.807],[-.787,1.512,-.807],[0,1,-1],r,pn),n.panel([-.938,.925,1.209],[.938,.925,1.209],[.782,1.498,.411],[-.782,1.498,.411],[0,1,1],r,pn),n.panel([-.787,1.515,-.807],[.787,1.515,-.807],[.782,1.501,.411],[-.782,1.501,.411],c,t,o);for(let h of[-1,1]){let f=[h,0,0];n.panel([h*.946,.981,-1.552],[h*.938,.925,1.209],[h*.782,1.498,.411],[h*.787,1.512,-.807],f,r,pn),n.panel([h*.964,.951,-1.578],[h*.967,.937,-1.236],[h*.796,1.515,-.634],[h*.785,1.517,-.811],f,t,o),n.line([h*.954,.918,1.232],[h*.78,1.498,.41],.068,t,0,!0),n.line([h*.958,.949,-1.57],[h*.786,1.51,-.796],.079,t,0,!0),n.line([h*.787,1.505,-.814],[h*.782,1.498,.401],.047,t,0,!0),n.line([h*.956,.945,-.345],[h*.789,1.507,-.255],.093,En,0,!0),n.line([h*.955,.986,-1.53],[h*.955,.915,1.23],.035,s,0,!0),n.line([h*.969,.929,1.24],[h*.969,.78,2.07],.021,En,0,!0),n.line([h*.56,.958,1.16],[h*.72,.852,1.958],.016,s,0,!0),n.line([h*.177,1.003,1.143],[h*.74,.964,1.123],.024,En,0,!0),n.b(1.024*h,.993,.88,.188,.062,.115,En),n.b(1.13*h,1.042,.903,.166,.115,.165,t,0,0,h*.14),n.b(1.13*h,1.046,.833,.154,.092,.032,s,pn,0,h*.14);for(let u of[-.962,-.32,.935])n.line([1.025*h,.869,u],[1.024*h,.673,u],.016,En,0,!0),n.line([1.024*h,.673,u],[.984*h,.364,u+.031],.014,En,0,!0);for(let u of[-.765,-.15])n.b(1.028*h,.797,u,.035,.044,.191,s);for(let u of[-1.471,1.388]){n.c(1.016*h,.4,u,.858,.044,.858,790547,0,0,0,Dr/2);let p=x=>[1.046*h,.394+Math.sin(x)*.437,u+Math.cos(x)*.437];for(let x=0;x<10;x++)n.line(p(x*Dr/10),p((x+1)*Dr/10),.044,t,0,!0);n.c(.982*h,.377,u,.753,.201,.753,i_,0,0,0,Dr/2),n.c(1.088*h,.377,u,.47,.024,.47,En,0,0,0,Dr/2),n.ring(1.104*h,.377,u,.491,.491,.178,s,0,0,Dr/2),n.c(1.127*h,.377,u,.146,.047,.146,s,0,0,0,Dr/2);for(let x=0;x<7;x++){let b=2*Dr*x/7;n.b(1.116*h,.377+.125*Math.sin(b),u+.125*Math.cos(b),.034,.042,.164,s,0,-b)}}n.b(h*.696,.675,2.193,.539,.197,.128,En,0,0,h*.256),n.b(h*.693,.679,2.21,.525,.154,.131,e?En:11059146,pn,0,h*.256),n.b(h*.912,.68,2.145,.066,.135,.151,e?En:12608293,0,0,h*.256),n.b(h*.731,.789,-2.222,.434,.18,.11,En,0,0,-h*.124),n.b(h*.731,.797,-2.237,.391,.14,.127,e?En:9381659,e?0:j,0,-h*.124),n.b(h*.714,.818,-2.304,.242,.031,.021,e?En:14834233,0,0,-h*.124)}n.b(0,.601,2.253,.862,.327,.091,En);for(let h=0;h<5;h++)n.b(0,.518+h*.051,2.301,.838,.019,.031,s);n.b(0,.38,2.262,1.79,.176,.161,t,o),n.b(0,.413,-2.268,1.884,.171,.146,t,o),n.b(0,.29,2.297,1.708,.073,.091,En),n.b(0,.281,-2.248,1.645,.086,.101,En),n.b(0,.763,-2.279,.974,.045,.03,s),e?n.panel([-.7,.976,1.169],[-.467,1.352,.651],[-.214,1.41,.558],[-.258,.967,1.171],a,790807):(n.label(0,.426,2.349,.407,.152,i),n.label(0,.612,-2.282,.438,.16,i,Dr))}var Xe=Math.PI,Qe=3424586,An=1252644,so=9146766,km=14999492,ur=15180344,u0=12406820,f0=9977380,Bm=2257785,Vm=7667663,d0=16729886,Tf=12381439,xs=16765321;function Hm(n,t,e){let i=Tn(1024,1152),r={};[["lift","FREIGHT   /   01"],["store","B1    BLOCK  UTILITIES"],["route","02    SERVICE TUNNEL"],["car","01    FREIGHT LIFT"],["exit","EXIT   BEHIND   YOU"],["storage","B1  /  STORAGE"],["power","DANGER    480 V"],["lock","INTERLOCK"],["bay","B1"],["toP","P2    \u2192"],["toB","\u2190    B1"],["hot","CAUTION    \u2022    HOT"],["east","P2   /   PARKING"],["west","B1   /   UTILITIES"],["main","MAIN  SWITCHBOARD"],["alley","SERVICE  ALLEY"],["left","\u2190    P2"],["right","B1    \u2192"]].forEach(([T,_],v)=>{let M=v%2*512,y=Math.floor(v/2)*128,E=["hot","power","lock"].includes(T);i.fillStyle=E?"#e6a236":v===8?"#ae431b":v===9||v===12?"#105f6f":"#14262f",i.fillRect(M,y,512,128),i.strokeStyle=i.fillStyle=E?"#172024":"#fff1cc",i.lineWidth=3,i.strokeRect(M+8,y+8,496,112),i.font="900 86px Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(_,M+256,y+69,457),r[T]=T==="bay"?[(M+173)/1024,1-(y+126)/1152,166/1024,124/1152]:[(M+2)/1024,1-(y+126)/1152,508/1024,124/1152]});let o=new ye({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,uniforms:{...t.uniforms,atlas:{value:new en(i.canvas)}}}),a=new Ot,c=new Ot,l=.15+-4.6,h=new De;n.add(h);function f(T,_,v,M,y,E=0){a.frame(T,_,v,E,()=>{a.b(0,.09,0,M+.18,.17,.39,An);for(let A of[-1,1])a.b(0,0,.086*A,M,.055,.085,y,j);for(let A of[-1,1])a.b(.46*M*A,.22,0,.04,.34,.034,Qe)}),e(T,_-.04,v,1.86,y,.32)}function u(T,_,v,M,y){T.b(_,y/2,v,M,y,.105,ur);for(let E=0;E<9;E++)T.b(_,.16+E*(y/9),v+.058,M+.025,.128,.014,An,0,0,0,.45)}function p(T,_,v,M,y,E){let A=M*Xe/2;a.frame(T,v,_,A,()=>{for(let P of[-1,1])a.b(P*(y/2+.135),1.42,.04,.3,2.84,.26,An),u(a,P*(y/2+.12),.19,.191,2.8);a.b(0,2.94,.075,y+.6,.29,.36,Qe),a.b(0,2.785,.198,y,.055,.11,xs,j),a.b(0,3.31,.106,y+.47,.57,.24,An),a.b(-y/2-.435,1.316,.145,.31,.58,.218,Qe),a.b(-y/2-.435,1.316,.26,.242,.51,.05,An),a.b(-y/2-.435,1.44,.29,.186,.083,.04,xs,j),a.c(-y/2-.435,1.213,.32,.13,.108,.13,ur,0,Xe/2);for(let P=-7;P<=7;P++)a.b(.19*P,.012,.36,.093,.018,.36,ur,0,0,-.42)}),c.label(T+.24*M,v+3.314,_,y+.21,.519,r[E],A),e(T+.31*M,v+2.72,_,2.5,xs,.4)}let x=[0,-4.6].map((T,_)=>{let v=T+.15;p(jt.front,16,v,1,3.2,_?"car":"lift");let M=new Ot;M.b(0,-1.39,0,.11,2.78,3.22,Qe);for(let E=0;E<17;E++)M.b(.024,-.08-E*.161,0,.105,.133,3.2,E>11?3557195:5726565,J),M.b(.073,-.04-E*.161,0,.027,.021,3.2,so);M.b(0,-2.724,0,.183,.106,3.26,ur);for(let E of[-1,1])M.b(.103,-1.38,E*1.49,.076,2.7,.049,An);let y=M.mesh(t);return n.add(y),y.position.set(-27.53,v+2.79,16),y}),b=new Ot,m=new Ot;b.b(-29.41,-.096,16,3.87,.192,3.36,Qe),b.b(-29.41,2.77,16,3.87,.121,3.37,Qe),b.b(-31.36,1.37,16,.13,2.8,3.36,5465438,J);for(let T=-7;T<=7;T++)b.b(-31.26,1.37,16+T*.216,.077,2.71,.067,Qe),b.b(-29.42,.004,16+T*.189,3.68,.009,.048,2173744);b.b(-31.19,1.66,16,.09,.89,2.72,An),m.label(-31.13,1.84,16,2.48,.43,r.car,Xe/2),m.label(-31.13,1.471,16,1.76,.242,r.exit,Xe/2);for(let T of[-1,1]){let _=16+T*1.62;b.b(-29.41,.503,_,3.77,1.01,.122,4544347,J),b.b(-29.41,2.52,_,3.77,.45,.122,Qe),b.b(-29.41,1.014,_-T*.069,3.74,.081,.14,ur);for(let v=0;v<24;v++)b.b(-31.23+.158*v,1.62,_,.028,1.47,.039,An);for(let v=0;v<3;v++)b.b(-31.2+v*1.76,1.36,_,.105,2.73,.16,Qe);b.b(-29.48,2.658,16+T*.71,2.68,.058,.14,xs,j),b.b(-29.42,.012,16+T*1.31,3.6,.017,.076,ur),a.b(-29.49,-.61,_+T*.32,4.12,8.64,.18,An);for(let v=0;v<10;v++)a.b(-29.5,-4.36+v*.771,_+T*.208,3.65,.061,.082,v%3===0?xs:so,v%3===0?j:0);for(let v of[-30.89,-28.09])a.b(v,-.61,_+T*.19,.15,8.26,.15,f0)}a.b(-31.55,-.55,16,.22,8.62,4.12,An),a.b(-27.59,-.76,16,.16,1.82,3.49,Qe);let d=new De;d.add(b.mesh(t),m.mesh(o)),n.add(d);for(let T of go)a.b(T.x,l-.104,T.z,T.w,.208,T.d,6777705,J),a.b(T.x,-.218,T.z,T.w,.274,T.d,3489863,J);for(let T of Sa)a.b(T.x,l+2.1,T.z,T.w,4.31,T.d,6842214,J);for(let T of[-10,10]){let _=T===10?-6.5:16;a.b(T,l+3.55,_,.36,1.62,3.27,Qe),p(T,_,l,Math.sign(T),3,"route"),c.label(T-.21*Math.sign(T),l+3.11,_,2.6,.48,T===10?r.east:r.west,-Math.sign(T)*Xe/2)}let g=[-1,1].map(T=>{let _=new Ot;for(let[M,y]of[[-10,16],[10,-6.5]]){_.b(M,1.39,y+T*.748,.29,2.8,1.51,4740699,J);for(let E of[-1,1]){_.b(M+E*.159,1.895,y+T*.76,.058,.56,.91,An);for(let A=-3;A<=3;A++)_.b(M+E*.198,1.89,y+T*.76+A*.116,.04,.56,.056,Qe);_.b(M+E*.17,1.124,y+T*.75,.099,.11,1.26,so),_.b(M+E*.174,1.36,y+T*.088,.064,2.72,.119,ur);for(let A=0;A<8;A++)_.b(M+E*.21,.23+A*.32,y+T*.088,.024,.133,.129,An,0,.35)}}let v=_.mesh(t);return v.position.y=l,h.add(v),v}),w=[d0,Vm].map(T=>{let _=new Ot;for(let[M,y]of[[-10,16],[10,-6.5]])_.b(M+Math.sign(M)*.29,l+2.96,y,.085,.084,2.62,T,j);let v=_.mesh(t);return h.add(v),v});for(let{x:T,z:_,w:v,d:M,h:y,kind:E}of _a){if(a.frame(T,l,_,0,()=>{if(a.b(0,.009,0,v+.13,.016,M+.114,2435884,J),E==="rack"){for(let A of[-1,1])for(let P of[-1,1])a.b(A*(v/2-.055),y/2,P*(M/2-.055),.118,y,.118,Bm);for(let A=0;A<3;A++){let P=.18+A*1.025;a.b(0,P,0,v,.134,M,u0);let D=Math.floor(v/1.02);for(let F=0;F<D;F++){let B=.45+(F+3*A)%4*.097,N=-v/2+(F+.5)*v/D;a.b(N,P+.07+B/2,0,v/D-.109,B,M-.27,(A+F)%3?10517326:6321512,J),a.b(N,P+.07+B/2,M/2-.125,.113,B,.033,12496519),a.b(N+.227,P+.218,M/2-.122,.21,.145,.036,km)}}}else if(E==="switchboard"){let A=Math.round(v/1.2);a.b(0,1.51,0,v,3,M,Qe);for(let P=0;P<A;P++){let D=-v/2+(P+.5)*v/A;a.b(D,1.56,-M/2,v/A-.036,2.91,.067,7832960,J),a.b(D,2.36,-M/2-.05,.66,.358,.048,An),a.b(D-.14,2.37,-M/2-.077,.219,.175,.027,Tf,j);for(let F=0;F<3;F++)a.b(D+.107+F*.075,2.31,-M/2-.084,.037,.088,.029,F===2?d0:Vm,j);a.b(D,1.72,-M/2-.09,.29,.374,.119,An),a.b(D,1.8,-M/2-.16,.204,.087,.067,u0),a.b(D+.45,1.37,-M/2-.12,.041,.35,.093,An);for(let F=0;F<5;F++)a.b(D,.42+F*.09,-M/2-.051,.74,.041,.04,Qe);a.c(D,3.53,0,.17,1.12,.17,so)}}else if(E==="column"){a.b(0,2.06,0,v,4.12,M,7895417,J),a.b(0,1.65,0,v+.026,.96,M+.026,u0);for(let A=0;A<6;A++)a.b(0,.133+.177*A,0,v+.04,.18,M+.04,A%2?ur:An)}else{a.b(0,y/2,0,v,y,M,10055240,J);for(let A of[-1,1])a.b(A*(v/2-.081),y/2,0,.141,y+.023,M+.041,12883813),a.b(0,y/2,A*(M/2-.081),v+.041,y+.023,.141,12292191),a.b(A*.221*v,y/2,0,.05,y+.048,M+.056,Qe),a.line([-.37*v,.13,A*(M/2+.026)],[.37*v,y-.13,A*(M/2+.026)],.082,12028761,0,!0)}}),E==="switchboard"){c.label(T,l+3.48,_-.74,3.87,.49,r.main,Xe);for(let A of[-1,1])c.label(T+A*v*(.5-1.5/Math.round(v/1.2)),l+1.25,_-.71,.76,.262,r.power,Xe)}if(E==="rack"&&c.label(T,l+3.19,_+.73,3.15,.43,r.storage),E==="column")for(let A of[-1,1])c.label(T+A*.409,l+1.65,_,.71,.67,r.bay,A*Xe/2),c.label(T,l+1.65,_+A*.409,.71,.67,r.bay,A<0?Xe:0)}for(let T of[-23,-15])for(let _ of[11.4,16,20.6])f(T,l+3.57,_,2.79,T<-20?xs:Tf,Xe/2);for(let T of[-26.4,-21.75,-15.75,-11.31])a.b(T,l+3.94,16,.31,.349,13.94,Qe);for(let T of[-1,1]){a.b(-18.75,l+.007,16+T*1.33,17.48,.012,.074,ur);for(let _=0;_<3;_++)a.c(-18.75,l+3.61,16+T*(1.74+_*.34),.194,17.47,.194,_===0?f0:so,0,0,0,Xe/2);for(let _=0;_<2;_++)a.b(-18.75+T*8.716,l+1.41,11.8+_*8.4,.078,.77,4.69,u0)}c.label(-10.094,l+1.462,11.75,3.42,.664,r.store,-Xe/2),c.label(-27.399,l+1.462,11.75,3.06,.664,r.alley,Xe/2);function S(T,_,v,M){a.frame(T,l,_,M,()=>{a.b(0,.006,0,v,.011,.443,Qe);for(let E=0;E<Math.floor(v*4);E++)a.b(-v/2+.126+E*.25,.014,0,.053,.008,.39,An);for(let E of[-1,1])a.b(0,.009,E*1.183,v,.015,.064,ur),a.b(0,.904,E*1.477,v,.25,.057,Bm),a.b(0,1.09,E*1.475,v,.059,.064,km),a.c(0,2.48,E*1.355,.17,v,.17,E<0?f0:so,0,0,0,Xe/2),a.c(0,2.83,E*1.382,.107,v,.107,so,0,0,0,Xe/2);let y=Math.ceil(v/4.45);for(let E=0;E<y;E++){let A=-v/2+(E+.5)*v/y;for(let P of[-1,1])a.b(A,1.76,P*1.432,.14,3.52,.139,Qe),a.c(A,2.48,P*1.355,.233,.12,.233,An,0,0,0,Xe/2),a.b(A,.33,P*1.34,.24,.081,.063,xs,j);a.b(A,3.42,0,.31,.21,3,Qe),a.b(A,3.26,0,.116,.083,1.914,Tf,j)}})}S(-7.25,16,5.5,0),S(-3,4.75,19.5,Xe/2),S(4.25,-6.5,11.5,0);for(let[T,_]of[[-3,16],[-3,-6.5]])f(T,l+3.31,_,1.98,xs);c.label(-1.536,l+1.72,16,2.13,.822,r.left,-Xe/2),c.label(-3,l+1.72,-7.963,2.13,.822,r.toP),c.label(-4.46,l+1.72,-6.5,2.13,.822,r.toB,Xe/2),c.label(-3,l+1.72,17.46,2.13,.822,r.right,Xe);for(let T of[-1,1]){for(let v of[1,8.5])a.b(-3+T*1.44,l+1.73,v,.158,.654,1.49,Qe),c.label(-3+T*1.352,l+1.73,v,1.39,.535,v===1?T===1?r.left:r.toP:T===1?r.right:r.toB,-T*Xe/2);let _=-3+T*1.329;a.c(_,l+2.09,4.75,.101,.83,.101,f0),a.c(_-T*.093,l+1.74,4.75,.208,.28,.208,Qe,0,0,0,Xe/2),a.ring(_-T*.231,l+1.74,4.75,.47,.47,.21,d0,0,0,Xe/2),a.b(_-T*.231,l+1.74,4.75,.062,.388,.051,d0)}return h.add(a.mesh(t),c.mesh(o)),T=>{d.position.y=.15+T.height,x.forEach((v,M)=>{let E=T.height===(M?-4.6:0)?T.door:0;v.visible=E<1,v.scale.y=Math.max(.001,1-E)});let _=T.tunnel;g.forEach((v,M)=>{v.position.z=(M?1:-1)*1.64*_*_*(3-2*_),v.visible=!T.linked}),w[0].visible=!T.linked,w[1].visible=T.linked}}var p0=Math.PI,jn=15135733,Hn=16761189,Ef=2562073,m0=8730916,fr=1185565,Ec=4454111,Af=16746287,Cf=16772028,Ac=1,Ae=2,g0=3,r_=4,s_=5,o_=7;function a_(){let n=Tn(1024,512);n.textAlign="center",n.textBaseline="middle";function t(i,r,s,o){let a=n.createLinearGradient(0,i,0,i+r);a.addColorStop(0,o),a.addColorStop(.47,s),a.addColorStop(1,o),n.fillStyle=a,n.fillRect(0,i,1024,r)}t(0,199,"#034341","#02171d"),n.fillStyle="#e2fff2",n.shadowColor="#1dfde3",n.shadowBlur=18,n.font="italic bold 162px Georgia,serif",n.fillText("Night Owl",512,103,770),n.shadowBlur=0;for(let i of[72,952])n.fillStyle="#ffce72",n.font="74px serif",n.fillText("\u2726",i,100);t(202,152,"#fff3c7","#e29f59"),n.fillStyle="#7f231d",n.fillRect(10,213,105,130),n.fillStyle="#fff1c3",n.font="bold 62px Arial,sans-serif",n.fillText("A1",62,280),n.fillStyle="#341a19",n.font="bold 69px Arial,sans-serif",n.fillText("STRATOSPHERIC DOGFIGHT",566,255,850),n.font="bold 38px monospace",n.fillText("T R O N N A L D    /    3 : 0 2",566,316),t(358,154,"#b73528","#641817"),n.fillStyle="#ffebb6",n.font="bold 101px Georgia,serif",n.fillText("45",512,440);let e=new en(n.canvas);return e.anisotropy=4,e}var c_=`
attribute vec4 coat;
varying vec4 paint;
varying vec3 N,P,W;
varying vec2 st;
void main(){
  paint=coat; st=uv; P=position;
  N=normalize(mat3(modelMatrix)*normal);
  W=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,l_=`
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
}`;function Gm(n,t,e){let{x:i,z:r}=Rs,s=new ye({vertexShader:c_,fragmentShader:l_,uniforms:{artwork:{value:a_()},noiseMap:t.uniforms.noiseMap,flash:t.uniforms.flash,running:{value:0},beat:{value:0},playhead:{value:0}}}),o=new De;o.position.set(i,an(i),r),o.rotation.y=p0,n.add(o);let a=new Ot,c=new Ot,l=new qs(.5,.5,1,64);function h(m,d,g,w,S,T,_,v=0){m.shape(l,d,g,w,2*S,T,2*S,_,v,p0/2)}let f=1.392;function u(m,d,g,w,S,T=!0){let _=new ls(m,g,9,54,p0);if(a.shape(_,0,f,d,1,1,1,w,S),T)for(let v of[-1,1])a.c(v*m,(f+.14)/2,d,2*g,f-.14,2*g,w,S)}function p(m,d,g,w,S,T){a.shape(new ls(g,w,8,54),0,m,d,1,1,1,S,T)}a.b(0,.74,-.045,1.092,1.304,.693,m0,Ac),h(a,0,f,-.045,.546,.692,m0,Ac),a.b(0,.057,0,1.032,.114,.747,fr);for(let[m,d,g,w]of[[.115,1.136,.783,jn],[.159,1.146,.808,Ef],[.197,1.118,.8,Hn]])a.b(0,m,0,d,.044,g,w,w===Ef?Ac:Ae);a.b(0,.8,.307,1.017,1.23,.037,fr),h(a,0,f,.303,.528,.043,fr),u(.541,.319,.019,jn,Ae),u(.512,.332,.013,Hn,Ae),u(.47,.334,.039,Ec,g0),u(.419,.345,.015,jn,Ae),u(.39,.344,.014,Af,g0),u(.366,.345,.01,Hn,Ae);for(let m of[-1,1]){for(let d of[.249,.275,.865,1.061,1.386])a.b(.464*m,d,.346,.194,d===.249?.072:.023,.09,jn,Ae);a.b(.465*m,.882,.344,.156,.259,.084,m0,Ac);for(let d=0;d<5;d++)a.b(.465*m,.832+d*.037,.395,.126,.014,.025,Hn,Ae);for(let d of[-1,1])a.b(m*.546,.766,d*.225,.015,1.101,.022,Hn,Ae);for(let d=0;d<7;d++)a.b(m*.547,.36+.046*d,-.077,.018,.021,.34,fr);for(let d of[.235,.847,1.292])for(let g of[-.27,.27])a.s(m*.549,d,g,.025,.034,.034,jn,Ae)}for(let m of[-1.23,-.74,0,.74,1.23])for(let d of[-.025,0,.025]){let g=m+d;a.b(.459*Math.sin(g),f+.459*Math.cos(g),.365,.012,.176,.058,d===0?Hn:jn,Ae,0,0,-g)}for(let m=-2;m<=2;m++)a.b(m*.026,1.88,.395,.021,.137-.031*Math.abs(m),.04,Hn,Ae);let x=1.318;h(a,0,x,.329,.311,.027,604984),p(x,.346,.305,.013,Hn,Ae),p(x,.347,.284,.009,Ec,g0),h(a,0,x,.345,.272,.025,fr),h(c,0,0,0,.255,.018,fr,s_),h(c,0,0,.012,.096,.01,14301218),h(c,0,0,.02,.082,.008,15554354);for(let m of[-1,1])for(let d=0;d<3;d++)c.b(0,m*(.045+d*.009),.027,.092-d*.015,.004,.005,Cf);c.label(0,.009,.029,.127,.055,[.385,.001,.23,.295]),h(c,0,0,.034,.012,.012,Hn,Ae);let b=c.mesh(s);b.position.set(0,x,.369),o.add(b),h(a,.279,1.473,.373,.053,.082,jn,Ae),h(a,.279,1.473,.415,.032,.015,Ef),a.line([.279,1.473,.431],[.223,1.304,.432],.018,jn,Ae),a.line([.223,1.304,.432],[.148,1.227,.424],.018,jn,Ae),a.b(.149,1.227,.422,.044,.078,.032,Cf,0,0,0,-.81),a.b(.133,1.211,.438,.043,.02,.013,10625812,0,0,0,-.81),a.b(0,1.655,.359,.562,.126,.065,Hn,Ae),a.label(0,1.655,.409,.541,.104,[0,.615,1,.38]);for(let m of[-1,1])for(let d=0;d<3;d++)a.b(m*(.291-.019*d),1.608+d*.036,.39,.041-d*.009,.013,.023,jn,Ae);a.b(0,.977,.356,.823,.198,.123,m0,Ac),a.b(0,.981,.414,.789,.164,.036,Hn,Ae),a.label(0,.988,.437,.745,.118,[0,.315,1,.283]),a.b(0,.897,.408,.782,.058,.077,fr);for(let m=-12;m<=12;m++)a.b(m*.03,.897,.45,.022,.03,.014,Math.abs(m)>9?Af:Ec,o_);a.b(0,.808,.387,.792,.113,.15,jn,Ae),a.b(0,.822,.454,.752,.081,.056,fr);for(let m=-8;m<=8;m++)a.b(m*.043,.823,.488,.037,.058,.072,(m+8)%5===0?11871773:Cf,0,-.32);a.b(0,.482,.332,.697,.56,.02,fr,r_);for(let m of[-1,1]){a.b(m*.348,.482,.342,.027,.579,.048,Hn,Ae);for(let d=-5;d<=5;d++){let g=d*.117,w=Math.max(-.273,-.335-g),S=Math.min(.273,.335-g);a.line([m*(g+w),.484+w,.356],[m*(g+S),.484+S,.356],.009,Hn,Ae,!0)}for(let d=0;d<2;d++)a.b(m*(.292+d*.031),.485,.374,.015,.554,.041,jn,Ae);h(a,.459*m,.703,.376,.055,.048,jn,Ae),h(a,.459*m,.703,.403,.04,.015,Hn,Ae),a.b(.459*m,.703,.415,.012,.056,.01,fr)}h(a,0,.487,.369,.085,.051,jn,Ae),h(a,0,.487,.402,.072,.021,1912374),p(.487,.418,.061,.006,Af,g0);for(let m=-2;m<=2;m++)a.b(m*.015,.487,.421,.009,.078-Math.abs(m)*.021,.015,Hn,Ae);o.add(a.mesh(s));for(let m of[-1,1])e(i+m*.469,1.326,r-.419,.71,Ec,.19);return e(i,2.02,r-.411,.89,Ec,.24),(m,d,g)=>{s.uniforms.running.value=+m,s.uniforms.playhead.value=d,s.uniforms.beat.value=g,b.rotation.z=-(d*.75%1)*2*p0}}var nn=Math.PI,Wi=3160126,Cc=1383973,Rf=10266533,bs=13933880,la=14142896,x0=1665144,Rc=10175773,b0=13236991,ys=16767371;function h_(){let n=Tn(1024,1024),t={};function e(o,a,c,l,h,f,u,p="#ffedc3"){n.fillStyle=u,n.fillRect(c,l,h,f),n.textAlign="center",n.textBaseline="middle",n.font="900 "+Math.floor(f*.77)+"px Arial, sans-serif",n.fillStyle=p,n.fillText(a,c+h*.5,l+f*.54,h*.89),t[o]=[(c+2)/1024,1-(l+f-2)/1024,(h-4)/1024,(f-4)/1024]}let i="#124557",r="#923b1d",s="#17232c";e("down","P2   \u2193   LOWER PARKING",0,0,1024,132,s),e("turn","P2   \u2192",0,132,512,138,i),e("up","\u2190   P1",512,132,512,138,i),e("door","SERVICE   02",0,270,640,106,s),e("lock","LOCKED",640,270,384,106,"#801c14"),e("A","A",0,376,196,184,i),e("B","B",196,376,196,184,r),e("p2","P2",392,376,346,184,s),e("out","P1  \u2191",738,376,286,184,i);for(let o of po)e("n"+o.n,String(o.n).padStart(2,"0"),(o.n-1)%5*204,560+Math.floor((o.n-1)/5)*116,204,116,o.z<Jt.end?i:r);return{map:new en(n.canvas),uv:t}}function Wm(n,t,e,i){let r=h_(),s=new Ot,o=new Ot,{top:a,end:c,half:l,edge:h,outside:f,inside:u,landing:p}=Jt,x=(u+f)/2,b=-4.6+.15;function m(v,M,y,E,A,P,D=0){s.label(v,M,y,E,A,r.uv[P],D)}function d(v,M,y,E,A,P=0){o.frame(v,M,y,P,()=>{o.b(0,.089,0,E+.23,.136,.33,Wi);for(let D of[-1,1])o.b(0,0,.087*D,E,.055,.056,A,j)}),i(v,M-.052,y,1.98,A,.29)}o.frame(h,0,a,-nn/2,()=>{o.b(0,3.115,0,3.46,.52,.42,Cc);for(let v=0;v<4;v++)o.b(0,2.793+v*.121,.164,2*l,.104,.146,Rf);o.b(0,2.706,.142,2*l,.056,.26,bs),o.b(0,2.669,.189,2.51,.029,.09,ys,j);for(let v of[-1,1]){o.b(v*(l+.083),1.542,.065,.195,2.81,.28,Wi),o.b(v*(l+.125),1.526,.211,.221,2.751,.091,bs);for(let M=0;M<9;M++)o.b(v*(l+.125),.285+.304*M,.267,.245,.117,.024,Cc,0,0,0,.48*v)}for(let v=-6;v<=6;v++)o.b(v*.192,.153,.33,.106,.014,.294,bs,0,0,-.39)}),m(h-.257,3.049,a,2.97,.413,"down",-nn/2),i(h-.243,2.54,a,2.4,ys,.46);let g=[[.003,1.148,.012,.074,bs],[.091,1.3,.185,.146,Wi],[.88,1.354,.28,.065,x0],[1.065,1.34,.045,.082,la],[1.199,1.289,.053,.074,Rf],[2.776,1.232,.071,.082,Rc]];function w(v,M,y,E,A,P){let D=Math.atan2(A-E,y),F=Math.hypot(A-E,y);o.frame(v,.15+E,M,P,()=>{let B=(N,G,U,et,lt,dt=0)=>{o.b(y/2,(A-E)/2+N,G,F,U,et,lt,dt,0,0,D)};B(-.091,0,.171,2*l,7172209,J),B(3.281,0,.208,2*l,3751749,J);for(let N of[-1,1]){for(let[G,U,et,lt,dt]of g)B(G,N*U,et,lt,dt);for(let G=0;G<5;G++){let U=(G+.5)/5;o.b(U*y,U*(A-E)+.37,N*1.335,.158,.066,.09,ys,j)}}for(let N=0;N<Math.floor(F*2);N++){let G=(N+.5)/Math.floor(F*2);o.b(G*y,G*(A-E)+.002,0,.038,.013,2.06,4410705,J,0,0,D)}})}w(h,a,u-h,0,p,0),w(x,a+l,c-a-2*l,p,-4.6,-nn/2);for(let v of[...Ma,...O0]){let{x:M,z:y,w:E,d:A,h:P,bottom:D}=v;o.b(M,(D+P)/2+.15,y,E,P-D,A,5791073,J)}o.b(x,p+.055,a,2*l,.19,2*l,6711913,J),o.b(x,p+3.427,a,2*l,.2,2*l,Wi),o.b((f+ke.east)/2,b-.098,c,f-ke.east,.196,2*l,6841958,J),o.b((f+ke.east)/2,b+3.392,c,f-ke.east,.204,2*l,Wi),o.b(27.03,b+3.826,c,.19,1.074,2*l,5002844,J);let S=u-ke.east,T=(u+ke.east)/2;for(let v of[-1,1])for(let[M,y,E,A,P]of g)o.b(T,b+M,c+v*y,S,E,A,P);for(let{z:v,sign:M,y}of mo){let P=function(D,F,B,N,G=0,U=A,et=nn/2,lt){let dt=new hi(1,B,Math.ceil(et*16)),{position:Yt,normal:qt,uv:ge}=dt.attributes;for(let Q=0;Q<Yt.count;Q++){let it=U+(.5-ge.getX(Q))*et,H=Math.sin(it),q=Math.cos(it);Yt.setXYZ(Q,D*H,Yt.getY(Q),D*q),qt.setXYZ(Q,-H,0,-q)}(lt?s:o).shape(dt,u,E+F,v,1,1,1,N,G,0,0,0,lt?r.uv[lt]:void 0),dt.dispose()};var _=P;let E=y+.15,A=nn/2-M*nn/4;P(zi,1.65,3.46,5791073,J);for(let[D,F,B,N,G]of g){let U=l+F-N/2;if(D>.02&&P(U,D,B,G),D<.2){let et=new uc(U,U+N,28,1,M<0?0:-nn/2,nn/2);o.shape(et,u,E+D+B/2,v,1,1,1,G,0,-nn/2),et.dispose()}}for(let D of[-1,1]){let F=A+D*.387;P(zi-.026,1.72,.84,Wi,0,F,.702),P(zi-.043,1.72,.75,16777215,_f,F,.67,D===-1?"turn":"up")}for(let D=0;D<4;D++){let F=A+(D-1.5)*.396;P(zi-.039,.37,.073,ys,j,F,.063)}o.c(u,E+1.57,v,.31,3.22,.31,Wi);for(let D of[.29,.55,.81,1.07])o.c(u,E+D,v,.32,.11,.32,bs)}d(30.02,2.02,a,1.69,ys,nn/2),d(x,p+3.141,a,1.83,b0),d(x,-.19,-11.37,1.67,ys),d(x,b+3.17,c,1.63,ys),d(28.84,b+3.15,c,1.77,b0,nn/2),o.b(18.45,b-.1,c,16.9,.2,34,6645866,J),o.b(18.45,-.049,c,16.93,.114,34,4277836,J);for(let v of[-22,-19.3,-16.6,-13.9,-11.2,-8.5,-4.5,-1.8,.9,3.6,6.3,9]){for(let M of[12.84,24.06])o.b(M,b+.006,v,5.17,.011,.077,la);o.b(18.45,b+.004,v,5.99,.008,.023,3422010)}for(let v of po){let M=v.side?1:-1,y=M>0?26.883:10.017,E=v.z<c?x0:Rc;o.b(y,b+1.381,v.z,.052,.903,2.707,E),o.b(y,b+1.925,v.z,.062,.073,2.71,la),o.b(v.x+1.899*M,b+.068,v.z,.185,.14,1.58,4475725,J);for(let A of[-1,1])o.b(v.x+1.899*M,b+.144,v.z+.48*A,.191,.021,.251,bs);m(y-.038*M,b+1.386,v.z,1.23,.687,"n"+v.n,-M*nn/2)}for(let v of[-1,1]){let M=c+v*16.966,y=v<0?x0:Rc;o.b(18.45,b+1.38,M,16.85,.92,.092,y),o.b(18.45,b+1.93,M,16.85,.071,.094,la),m(18.45,b+2.27,M-v*.068,3.07,1.62,"p2",v<0?0:nn);for(let E of[12.68,24.22]){o.b(E,b+2.39,M-.087*v,3.38,1.211,.123,Wi);for(let A=0;A<8;A++)o.b(E,b+1.92+.135*A,M-.163*v,3.21,.055,.112,Cc)}for(let E=0;E<6;E++){let A=c+v*(3.28+E*2.19);o.b(18.45,b+.01,A,.09,.012,.94,bs)}for(let E of[16.67,20.28]){let A=E<18?-1:1;o.b(E,b+.012,c+v*6,.153,.013,1.51,la);for(let P of[-1,1])o.b(E+P*.218,b+.013,c+v*6+A*.569,.135,.015,.714,la,0,P*A*.752)}}for(let v=0;v<6;v++){let M=-20.665+v*5.67;for(let y of[14,18.45,22.9])d(y,b+3.62,M,2.24,y===18.45||M<c?b0:ys,nn/2)}for(let v of[11.32,16.63,20.27,25.58]){for(let M of[-.14,.14])o.c(v+M,b+3.766,c,.14,33.95,.14,M<0?Rc:Wi,0,nn/2);for(let M=0;M<11;M++)o.b(v,b+3.671,-22+M*3.11,.54,.06,.095,Rf)}for(let v of[-19.3,-11.2,-1.8,6.3]){o.b(18.45,b+4.057,v,16.93,.56,.74,5725797,J),o.b(18.45,b+.011,v,1.64,.018,.321,Cc);for(let M=-8;M<=8;M++)o.b(18.45+M*.091,b+.022,v,.033,.019,.3,Wi)}for(let{x:v,z:M,w:y}of xa){let E=M<c?x0:Rc;o.b(v,b+2.09,M,y,4.18,y,9670795,J),o.b(v,b+3.681,M,y+.38,.26,y+.38,7828849,J),o.b(v,b+.585,M,y+.023,1.17,y+.023,Cc),o.b(v,b+1.68,M,y+.02,1.036,y+.02,E);for(let A=0;A<4;A++)o.b(v,b+.23+.244*A,M,y+.038,.107,y+.038,bs);for(let A of[-1,1])m(v,b+1.71,M+A*.375,.62,.66,M<c?"A":"B",A>0?0:nn),m(v+A*.373,b+1.71,M,.608,.389,"p2",A*nn/2)}for(let v of ga)o.b(v.x,b+.013,v.z,4.47,.019,2.044,2435628,J),o.frame(v.x,b+.013,v.z,v.side?-nn/2:nn/2,()=>ca(o,v.paint,!1,e.plate));for(let{x:v,z:M,w:y,d:E,h:A}of ba)o.frame(v,b,M,0,()=>{o.b(0,A/2,0,y,A,E,9003844,J);for(let P of[.103,A-.097])o.b(0,P,0,y+.055,.123,E+.059,11634003);o.b(.256*y,A/2,0,.045,A+.04,E+.091,Wi);for(let P of[-1,1])o.b(P*(y*.5-.113),A*.5,0,.121,A+.025,E+.053,11370837),o.b(0,A*.5,P*(E*.5-.115),y+.059,A+.023,.121,11634268),o.line([-.38*y,.15,P*(E/2+.024)],[.38*y,A-.15,P*(E/2+.024)],.074,12094554,0,!0),o.line([P*(y/2+.024),.15,-.38*E],[P*(y/2+.024),A-.15,.38*E],.074,12094554,0,!0);o.label(0,A*.653,E*.5+.058,y*.52,.212,e.electric)});m(26.863,b+3.678,c,2.038,.611,"out",-nn/2);for(let v of[-1,1])o.b(26.883,b+1.64,c+v*1.41,.099,3.27,.071,b0,j);n.add(o.mesh(t)),n.add(s.mesh(new ye({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,uniforms:{...t.uniforms,atlas:{value:r.map}}})))}var Qn=Math.PI,yn=1448735,_n=3291457,Gn=11384498,y0=1316120,Ur=12333092,ti=15181097,Pi=2251662,Pf=12709375,Pc=16767634,oo=13287330;function Xm(n,t,e,i){let r=new Ot,{x:s,carZ:o,parts:a,bay:c,rise:l}=Ft,h=.15,f=h+l,[u,p,x,b]=W0;function m(g,w,S,T,_,v=0){r.frame(g,w,S,v,()=>{r.b(0,.065,0,T+.14,.09,.29,_n);for(let M of[-.076,.076])r.b(0,0,M,T,.052,.052,_,j)}),i(g,w-.06,S,2.3,_,.33)}function d(g,w,S,T){r.b(g,w+.145,S,.195,.29,.155,T),r.b(g,w+.305,S,.145,.044,.116,T),r.b(g+.045,w+.347,S,.074,.04,.09,yn),r.b(g,w+.15,S+.08,.162,.113,.011,oo),r.b(g,w+.164,S+.088,.157,.035,.007,Pi)}r.b(s,.144,17.375,7.78,.024,16.65,7566452,J),r.b(s,4.692,22.12,8.48,.18,7.66,4804436,J),r.b(s,3.89,c+.04,7.8,1.61,.26,_n);for(let g of[-1,1]){let w=g<0,S=w?a:c,T=w?Pc:Pf;r.frame(s,0,S,w?0:Qn,()=>{for(let v of[-1,1]){let M=v*(Ft.width*.5+.055);r.b(M,1.69,0,.16,3.16,.32,yn),r.b(M,1.69,.16,.119,3.12,.06,Gn);for(let y=0;y<4;y++)r.b(M,.31+y*.22,.195,.12,.1,.013,ti)}r.b(0,3.25,0,6.28,.5,.37,yn);for(let v=0;v<6;v++)r.b(0,2.87+v*.097,.17,5.94,.083,.105,6515041);r.b(0,2.804,.153,6,.065,.16,_n),r.b(0,2.777,.196,5.77,.027,.047,T,j),r.b(0,3.111,.24,1.77,.51,.09,yn),r.label(0,3.111,.289,1.68,.45,w?e.parts:e.bay),r.b(0,.161,0,5.94,.01,.134,Gn);for(let v=-10;v<=10;v++)r.b(v*.275,.164,-.21,.165,.014,.127,ti,0,0,-.37)}),m(s+g*2.12,3.3,16,1.72,Pc,Qn/2);let _=s+g*3.86;for(let[v,M]of[[11.28,4.44],[22.09,7.18]])r.b(_,.7,v,.074,1.1,M,2966091,J),r.b(_,1.37,v,.08,.147,M,Ur),r.b(_,1.502,v,.081,.052,M,oo),r.b(_,.225,v,.12,.15,M,yn),r.line([_-g*.067,2.69,v-M/2],[_-g*.067,2.69,v+M/2],.049,ti);r.b(s+g*1.342,.163,21.87,.08,.012,6.32,ti),r.b(s+g*1.69,.163,24.995,.73,.012,.08,ti),r.b(s+g*2.59,4.48,22,.146,.25,7.31,_n);for(let v of[20.06,24.19])m(s+g*2.59,4.22,v,2.43,Pf,Qn/2)}for(let g of[11.38,13.2,15.77,18.04,21.09,23.68])r.b(s,.157,g,7.65,.002,.023,4605256,J);for(let g of[-2.71,2.71])r.b(s+g,.1575,17.35,.021,.003,16.59,4736322,J);for(let[g,w,S,T]of[[.08,20.56,1.05,.6],[-.36,20.62,.42,.32],[.2,20.81,.32,.25],[.56,20.67,.22,.19],[-.21,21.07,.21,.14],[-.29,21.25,.1,.08],[-2,23.07,.26,.22],[2.26,19.84,.36,.29],[2.36,19.97,.14,.2]])r.c(s+g,.16,w,S,.003,T,.2<S?3881010:4670530,J,0,w);r.b(s,.161,19.29,2.09,.009,.32,yn);for(let g=-13;g<=13;g++)r.b(s+.075*g,.169,19.29,.03,.012,.3,_n);r.b(s,1.08,25.67,7.72,1.83,.075,2702921,J),r.b(s,1.99,25.65,7.74,.18,.065,Ur),r.b(s,2.146,25.65,7.74,.046,.065,oo),r.label(s,1.38,25.618,3.24,.56,e.shop,Qn),r.label(-10.436,2.084,23.08,2.015,.6,e.service,-Qn/2),m(s,4.195,19.17,3.52,Pf),m(s,3.99,25.14,2.45,Pc),r.frame(u.x,0,u.z,0,()=>{r.b(0,.66,-.36,7.69,1,.21,yn),r.b(0,1.164,0,7.68,.106,.932,9397824,J),r.b(0,1.132,.455,7.68,.036,.041,Gn),r.b(0,1.984,-.392,7.67,1.55,.12,_n);for(let g of[-1,1]){let w=g*1.69;r.b(w,.686,0,1.723,.88,.882,6429209);for(let T of[-.69,.69])r.c(w+T,.24,.322,.18,.104,.18,y0,0,Qn/2),r.b(w+T,.69,.45,.047,.83,.04,Gn);for(let T=0;T<6;T++){let _=.334+T*.136;r.b(w,_,.425,1.315,.127,.069,Ur),r.b(w,_+.024,.471,1.16,.028,.044,Gn)}r.b(w,1.96,-.313,1.74,1.28,.049,2437691);for(let T=0;T<8;T++){let _=w+g*(T*.192-.678),v=.772-T*.055;r.ring(_,2.39,-.248,.115,.115,.112,Gn),r.c(_,2.41,-.258,.04,.113,.04,yn,0,Qn/2),r.b(_,2.35-v*.5,-.252,.042,v,.032,Gn);for(let M of[-1,1])r.b(_+.038*M,2.34-v,-.252,.032,.098,.042,Gn,0,0,0,M*.25)}let S=g*3.18;for(let T of[-.593,.593])r.b(S+T,1.455,-.065,.064,2.59,.74,_n);for(let T=0;T<5;T++){let _=.231+.497*T;if(r.b(S,_,-.063,1.18,.062,.73,7765372),r.b(S,_,.31,1.16,.057,.028,ti),T<2)r.b(S,_+.211,0,1.04,.35,.644,8414022,J),r.b(S,_+.234,.325,.31,.11,.015,oo);else for(let v=0;v<4;v++)d(S+(v-1.5)*.256,_+.034,.112,[Pi,Ur,ti][(T+(v>>1))%3])}r.b(S,2.593,.234,1.14,.267,.074,_n),r.label(S,2.593,.276,.91,.24,e.oil),r.b(g*.773,.641,.13,.075,.95,.53,_n)}r.label(0,2.313,-.32,1.51,.421,e.service),r.b(0,1.821,-.209,1.42,.067,.202,yn);for(let g=0;g<9;g++){let w=-.552+g*.138;r.c(w,1.93,-.182,.068,.19,.068,g%3===0?ti:Ur),r.c(w,1.65,-.182,.021,.335,.021,Gn)}r.c(-.432,1.267,.244,.315,.1,.315,Pi),r.b(-.432,1.362,.244,.443,.138,.181,Pi);for(let g of[-.154,.139])r.b(-.432+g,1.426,.244,.104,.18,.23,Pi),r.b(-.432+g,1.521,.244,.11,.038,.247,Gn);r.line([-.815,1.378,.244],[-.64,1.378,.244],.046,Gn),r.line([-.799,1.243,.208],[-.799,1.485,.28],.021,Gn);for(let g=0;g<3;g++)d(1.76+g*.243,1.219,.115,g===1?ti:Pi);r.b(0,2.796,-.107,7.59,.116,.676,yn)});for(let g of[-1,1])m(s+g*1.865,2.694,9.69,3.48,Pc);m(s,3.279,12.15,3.42,Pc),r.b(s,4.327,o,2*Ft.post+.43,.238,.363,Pi),r.b(s,4.141,o,3.3,.05,.074,ti);for(let g of G0){let{x:w,z:S}=g,T=Math.sign(w-s);r.b(w,.204,S,g.w,.105,g.d,_n),r.b(w,2.261,S,.394,4.082,.455,Pi),r.b(w-T*.19,2.132,S,.087,3.738,.261,yn),r.c(w-T*.233,2.129,S,.085,3.698,.085,Gn),r.b(w-T*.132,f+.312,S,.349,.79,.541,Pi),r.b(w,1.06,S-.237,.235,1.447,.032,yn);for(let _=0;_<6;_++)r.b(w,.479+.22*_,S-.26,.241,.112,.024,ti,0,0,0,-.41);r.b(w,3.51,S-.237,.223,.735,.035,oo);for(let _ of[-1,1]){r.b(w+T*.13,.469,S+_*.234,.107,.44,.091,Pi),r.c(w-T*.171,f+.108,S+_*.182,.218,.235,.218,_n);let v=s+T*.769,M=S+_*.874;r.line([w-T*.171,f+.094,S+_*.182],[v,f+.094,M],.15,ti,0,!0),r.c(v,f+.17,M,.197,.16,.197,yn)}if(r.b(s+T*.69,f+.251,S,.21,.108,2.22,_n),T>0){r.b(w,1.585,S-.291,.278,.546,.158,10067608);for(let _ of[-1,1])r.c(w,1.58+_*.106,S-.386,.093,.053,.093,_>0?8388518:Ur,_>0?j:0,Qn/2);r.c(w+.196,1.098,S,.171,.797,.171,yn),r.line([w+.222,1.396,S],[w+.222,4.337,S],.038,y0)}}r.frame(s,f,o,Qn,()=>{ca(r,12666925,!1,e.plate),r.b(0,.298,0,1.684,.122,4.321,yn);for(let g of[-1.471,1.388])r.line([-.98,.342,g],[.98,.342,g],.144,_n),r.b(0,.28,g,.51,.122,.39,_n);r.line([-.376,.265,1.52],[-.376,.265,-2.248],.079,Gn),r.c(-.376,.29,-1.698,.199,.632,.199,7829622,0,Qn/2);for(let g=-1;g<=1;g++)r.b(.192,.233,g*.48,.683,.045,.107,_n)}),r.frame(p.x,0,p.z,Qn/2,()=>{for(let g of[-1.86,0,1.86])for(let w of[-.276,.276])r.b(g,1.281,w,.07,2.247,.078,Pi);for(let g=0;g<4;g++){let w=.267+g*.551;r.b(0,w,0,p.d,.088,p.w,_n),r.b(0,w,.35,p.d,.062,.018,ti);for(let S=0;S<4;S++){let T=(S-1.5)*.899;if(g===2||S===3)for(let _=-1;_<2;_++)d(T+_*.252,w+.045,.193,g===1?Ur:S%2?Pi:ti);else r.b(T,w+.253,0,.778,.411,.626,9465680,J),r.b(T,w+.246,.316,.091,.404,.01,11836534),r.b(T-.193,w+.29,.32,.212,.098,.012,oo)}}});for(let g=0;g<5;g++){let w=.303+g*.281;r.c(x.x,w,x.z,x.w-.027,.262,x.d-.027,y0);for(let S of[-.069,.069])r.c(x.x,w+S,x.z,x.w-.016,.048,x.d-.016,2369065)}r.c(x.x,1.56,x.z,.66,.031,.66,_n),r.c(x.x,1.58,x.z,.514,.019,.514,yn),r.frame(b.x,0,b.z,Qn/2,()=>{r.c(0,.832,0,.685,1.042,.685,Ur);for(let g of[-1,1])r.s(0,.832+g*.519,0,.68,.31,.68,Ur),r.c(0,.832+g*.375,0,.697,.049,.697,yn),r.b(g*.21,.244,0,.093,.171,.46,_n);r.b(0,1.498,0,.701,.075,.466,_n),r.c(.107,1.68,0,.281,.519,.281,yn,0,0,0,Qn/2);for(let g=0;g<5;g++)r.b(-.24,1.56+g*.067,0,.232,.042,.221,Gn);r.c(0,1.392,.344,.195,.082,.195,oo,0,Qn/2),r.b(.014,1.408,.391,.014,.085,.011,yn,0,0,0,-.55);for(let g=0;g<3;g++)r.ring(.12,.893,.315+g*.037,.539,.561,.41,y0)}),n.add(r.mesh(t))}var rn=.15,ue=Tt+rn,Ym=-Math.PI/2,u_=-Ym,vn=2635065,_s=8950930,If=12373709,qm=12831933,Ic=14147020,Xi=1659468,_0=1130040,dr=10354653,Lc=15771720,Dc=16763256,Uc=1120800;function Zm(n,t,e,i){let r=ln(244),s=new Ot;function o(){n.add(s.mesh(t)),s=new Ot}function a(x,b,m,d,g){s.b(x,b+.061,m,d+.18,.13,.37,vn);for(let w of[-1,1])s.b(x,b-.02,m+w*.083,d,.062,.062,g,j);i(x,b-.08,m,2.6,g,.31)}function c(x,b,m,d,g,w,S=Ym){s.b(x,b,m,.098,g+.1,d+.1,Uc),s.label(x+Math.sign(S)*.056,b,m,d,g,e[w],S)}function l(x,b,m,d){for(let[g,w]of[[d,.29*d],[.29*d,d]])s.b(x,b,m,.058,g,w,dr,j)}for(let[x,b,m,d]of[[X.storeNorth,X.storeSouth,"prescriptions",dr],[X.north,X.south,"stairs",Dc]]){let g=(x+b)/2,w=b-x;for(let S of[-1,1]){let T=g+S*(w/2+.025);s.b(10.07,1.65,T,.4,3.17,.164,vn),s.b(9.85,1.62,T,.053,3.06,.086,_s),s.b(9.835,1.57,T-S*.049,.062,2.86,.017,d,j);for(let _=0;_<5;_++)s.b(9.807,.39+_*.56,T,.025,.042,.04,If)}s.b(10.22,3.195,g,.59,.686,w+.21,vn),s.c(10.25,3.09,g,.438,w-.056,.438,_s,0,Math.PI/2);for(let S=0;S<4;S++)s.b(9.96,2.786+S*.087,g,.127,.078,w-.08,S===0?_s:5792612);s.b(9.951,2.724,g,.22,.052,w-.05,Uc),s.b(10.21,2.742,g,.063,.042,w-.23,d,j);for(let S of[-1,1])s.b(9.874,2.795,g+S*w*.36,.08,.105,.18,vn);c(9.816,2.952,g,m==="stairs"?1.67:1.87,.334,m),s.b(10.058,.156,g,.21,.023,w-.05,_s),s.b(10.039,.17,g,.048,.012,w-.22,m==="stairs"?Lc:Xi)}s.b(14.23,.145,11,8.53,.014,3.8,6451052,J);for(let x of[-1,1])s.b(14.21,.159,11+x*1.46,8.4,.014,.058,8369063),s.b(14.25,3.25,11+x*1.86,8.37,.21,.104,Xi);for(let x of[11.93,16.58])a(x,3.225,11,1.48,dr);for(let[x,b]of[[10.255,.51],[13.48,1.8],[17.93,1.14]])s.b(x,1.77,9.105,b,3.2,.071,5598567,J),s.b(x,1.18,9.155,b,.166,.041,Xi),s.b(x,.279,9.16,b,.22,.061,vn);s.b(13.48,1.996,9.18,1.13,1.13,.083,_0),s.b(13.48,1.996,9.232,.82,.247,.044,dr,j),s.b(13.48,1.996,9.234,.247,.82,.044,dr,j),s.b(14.25,1.76,12.875,8.46,3.34,.078,10267039,J);for(let x of[.27,1.22,2.91])s.b(14.25,x,12.815,8.45,.13,.098,x===.27?vn:Xi);s.b(14.02,2,12.79,2.88,.63,.076,vn),s.label(14.02,2,12.74,2.71,.49,e.pharm,Math.PI),o(),s.b(14.14,.148,6.73,8.17,.015,4.69,qm,ia);for(let x of[5.48,8.41])s.b(14,.159,x,7.95,.014,.096,Xi);for(let x of[11.36,15.53])a(x,3.288,6.75,2.02,14352368);s.b(14.25,1.785,4.596,8.37,3.27,.065,10993333,J),s.b(14.25,2.829,4.65,8.42,.45,.077,Xi),s.label(13.64,2.825,4.698,1.58,.415,e.firstAid),s.b(18.15,1.77,6.73,.09,3.28,4.3,10992569,J),c(17.819,2.86,6.71,2.12,.476,"prescriptions");let h=[4621452,14846281,13392194,8882346,4228957,6397117];function f(x,b,m,d,g,w){let S=d/g,T=.31,_=h[0];for(let v=0;v<g;v++){if(v%3===0&&(T=.182+r()*.14,_=h[Math.floor(r()*h.length)]),r()<.22)continue;let M=x+(v-(g-1)/2)*S,y=r()>.21?Ic:_;v%9===3?(s.c(M,b+T*.4,m,.134,T*.8,.134,10908231),s.c(M,b+T*.85,m,.132,T*.161,.132,If),s.c(M,b+T*.425,m,.137,T*.345,.137,qm)):(s.b(M,b+T/2,m,S*.89,T,.183,y,J),s.b(M,b+T*.57,m+w*.094,S*.877,T*.28,.012,y===Ic?_:Ic))}}for(let x of xo){let{kind:b,x:m,z:d,w:g,d:w,h:S}=x;if(b==="rxShelves"||b==="rxIsland"){let T=b==="rxShelves",_=T?5:3;s.b(m,rn+.117,d,g,.233,w,vn),s.b(m,rn+S*.5,T?d-.237:d,g,S,.091,Xi);for(let v of[-1,1])s.b(m+v*(g/2-.032),rn+S/2,d,.066,S,w,5862512);for(let v=0;v<_;v++){let M=rn+.248+v*(T?.403:.341);s.b(m,M,d,g,.047,w,13488584);for(let y of T?[1]:[-1,1])s.b(m,M,d+y*w*.5,g,.055,.022,3626582),f(m,M+.028,d+y*(w/2-.144),g-.103,T?30:10,y)}if(s.b(m,rn+S,d,g+.01,.076,w+.012,Xi),T){s.b(m,rn+S-.058,d+.256,g,.021,.044,dr,j);for(let v=-1;v<=1;v++)s.b(m+v*g/4,rn+S/2,d,.042,S,w,6720647)}else l(m-g*.5-.024,.846,d,.489)}else if(b==="rxDrawers"){s.b(m,rn+S/2,d,g-.06,S,w,vn);for(let T=0;T<6;T++)for(let _=0;_<6;_++){let v=.454+T*.371,M=d+(_-2.5)*.639;s.b(m-.22,v,M,.061,.345,.607,_===3&&T===2?5399907:10596775),s.b(m-.27,v+.076,M,.054,.048,.224,vn)}}else{s.b(m,rn+(S-.06)*.5,d,g-.075,S-.06,w-.07,_0,J);for(let _ of[-1,0,1])s.b(m-g*.5+.021,.673,d+_*.77,.04,.773,.714,Xi);s.b(m,rn+S-.04,d,g,.08,w,14801341,J),s.b(m-g*.5,rn+S-.104,d,.03,.035,w-.09,dr,j),l(m-g*.5-.022,.659,d,.51),s.b(m,1.228,d-.54,.429,.103,.632,Uc),s.c(m,1.424,d-.54,.083,.36,.083,vn),s.b(m,1.577,d-.54,.089,.456,.678,Uc,0,0,0,-.15),s.b(m-.053,1.577,d-.54,.02,.399,.591,2117714,j,0,0,-.15);for(let _=0;_<4;_++)s.b(m-.099,1.692-_*.066,d-.54,.023,.018,.469-_*.047,10213833,j);let T=ed;s.b(T.x,rn+T.y-.018,T.z,.498,.032,.63,vn);for(let _ of[-1,1])s.b(T.x+_*.24,rn+T.y+.021,T.z,.027,.062,.64,Lc),s.b(T.x,rn+T.y+.021,T.z+_*.305,.485,.062,.027,Lc)}}for(let x=0;x<10;x++)s.b(14.79+r()*.7,.17+x*.001,7.02+r()*1.56,.12,.003,.198,Ic,J,0,r()*3);o();let u=X.end-X.start;s.b(14.12,.149,on,8.26,.02,X.south-X.north,6648429,J),s.b(14.17,2.097,X.south+.025,8.3,4.18,.096,9016976,J),s.b(18.292,5.615,on,.224,2.828,X.south-X.north,10266017,J),s.b((X.end+10.38)/2,ue+.468,(X.rail+X.north)/2,X.end-10.38,.987,X.north-X.rail,4419427,J),s.b((X.end+10.38)/2,ue+.995,(X.rail+X.north)/2,X.end-10.38,.105,.302,vn),s.b((X.end+10.38)/2,ue+1.05,(X.rail+X.north)/2,X.end-10.38,.032,.25,Lc),s.b((X.end+10.38)/2,2.188,X.north+.023,X.end-10.38,4.08,.047,7438971,J);for(let[x,b]of Kc.entries()){let m=b.h+rn,d=b.x-b.w*.5;s.b(b.x,rn+b.h*.5,b.z,b.w,b.h,b.d,8094076,J),s.b(b.x,m-.027,b.z,b.w+.018,.054,b.d,3489604,J),s.b(d+.019,m+.004,b.z,.046,.014,b.d-.18,14726260),s.b(d-.006,m-.026,b.z,.018,.049,b.d-.18,12554330),s.b(d-.005,m-.151,b.z,.014,.042,b.d-.18,3621953);for(let g of[-1,1]){let w=on+g*(b.d*.5-.087);s.b(b.x,m+.058,w,b.w+.006,.214,.116,_0),x%4===1&&(s.b(d-.005,m-.104,w-g*.293,.036,.082,.252,vn),s.b(d-.029,m-.104,w-g*.293,.022,.045,.185,Dc,j))}}for(let x of[-1,1]){let b=on+x*((X.south-X.north)/2-.185);for(let m of[X.start+.09,X.start+u*.33,X.start+u*.66,X.end-.064]){let d=rn+La(m);s.c(m,d+.55,b,.051,.943,.051,_s),s.c(m,d+.156,b,.112,.076,.112,vn)}s.line([X.start,rn+1.041,b],[X.end,ue+1.041,b],.081,13338433),s.line([X.start,rn+.586,b],[X.end,ue+.586,b],.035,_s)}s.b(18.14,ue+.667,on,.091,1.316,X.south-X.north,Xi),s.b(18.07,ue+1.32,on,.061,.081,X.south-X.north,Lc),c(18.079,ue+1.976,on-.05,1.132,.96,"floorTwo"),a(16.58,6.716,15.28,1.72,Dc),a(12.33,6.72,15.28,1.24,Dc);for(let x of[-1,1]){let b=on+x*1.68;s.b(10.76,3.66,b,.46,.2,.2,vn),s.b(10.76,3.623,b,.34,.08,.234,Dc,j)}for(let x of Ia)s.b(x.x,ue-.26,x.z,x.w,.48,x.d,7831160,J),s.b(x.x,ue-.009,x.z,x.w,.026,x.d,9742755,ia);s.b(14.25,ue+2.767,10.985,8.46,.096,12.03,11186855,J),s.b(14.25,ue+1.39,4.73,8.46,2.8,1.46,7885381,Ee),s.b(14.25,ue+1.39,17.64,8.46,2.8,.72,7885381,Ee),s.b(18.309,ue+1.39,9.49,.258,2.8,8.06,11450025,J);for(let[x,b]of[[X.stockNorth,9.72],[12.28,X.south]])s.b(10.39,ue+1.39,(x+b)/2,.159,2.8,b-x,8413528,Ee),s.b(10.489,ue+1.39,(x+b)/2,.051,2.77,b-x,7902347,J);for(let x of[-1,1]){let b=11+x*1.288;s.b(10.278,ue+1.365,b,.378,2.78,.124,vn),s.b(10.074,ue+1.365,b,.036,2.72,.043,dr,j),s.b(10.432,ue+1.365,b,.131,2.72,.043,dr,j)}for(let x of[8.2,13.8,16.6]){s.b(10.525,ue+1.407,x,.038,1.766,1.432,Uc);for(let b=0;b<9;b++)s.b(10.56,ue+.687+b*.174,x,.064,.131,1.324,_s,0,0,0,.214)}c(10.097,ue+2.569,11,2.49,.356,"stockroom"),c(10.494,ue+2.569,11,1.044,.369,"exit",u_),s.b(18.127,ue+.662,9.44,.113,1.303,8.06,Xi),s.b(18.042,ue+1.313,9.47,.064,.083,8.022,If),c(18.041,ue+1.991,10.93,2.822,.557,"pharm"),l(17.972,ue+.864,10.93,.652);let p=X.stockNorth+.38;s.b(14.32,ue+1.17,p,7.59,2.34,.69,_0);for(let x=0;x<6;x++){let b=11.206+1.25*x;for(let m=0;m<4;m++){let d=ue+.334+m*.563,g=[7956042,9599326,10656643,5334366][Math.floor(r()*4)];s.b(b,d,p+.144,1.165,.481,.463,g,J),s.b(b+.119,d,p+.383,.126,.485,.012,13219205),s.b(b-.267,d+.048,p+.386,.282,.149,.015,Ic),s.b(b-.267,d+.076,p+.4,.212,.025,.017,vn),s.b(b,d-.26,p+.275,1.239,.041,.233,_s)}s.b(b-.615,ue+1.22,p+.37,.062,2.43,.073,vn)}s.label(12.14,ue+2.482,p+.41,1.036,.328,e.supply);for(let x of[12.29,16.16])a(x,ue+2.554,8.21,2.12,14479335),a(x,ue+2.554,11.763,2.12,dr);o()}var Cn=Math.PI,Mn=3158326,Ii=1251358,Nr=11320256,In=13145933,ao=16760177,Nc=9175027,co=6305578,zr=14010280,zc=9976622,v0=11197183;function Km(n,t,e,i){let r=ln(122),s=new Ot,o=()=>{n.add(s.mesh(t)),s=new Ot};function a(c,l,h,f,u=1.6){s.b(c,l+.071,h,u+.22,.1,.37,Mn);for(let p of[-.086,.086])s.b(c,l,h+p,u,.057,.054,f,j);i(c,l-.055,h,2.3,f,.42)}for(let{x:c,z:l,w:h,d:f,h:u,finish:p}of Cs){if(p==="stairwell")continue;let x=p==="concrete"||p==="shop";s.b(c,u/2,l,h,u,f,x?6315613:p==="rear"?7557440:7426122,x?J:Ee)}for(let c of[-1,1]){if(c>0)s.b(18.93,.052,-4.5,17.23,.173,53,6315611,J);else{let l=bt.z-bt.half,h=bt.z+bt.half;for(let[f,u,p,x]of[[-27.545,-10.315,-31,l],[-27.545,-10.315,h,22],[-27.545,bt.lip,l,h],[bt.wall,-10.315,l,h]])s.b((f+u)/2,.052,(p+x)/2,u-f,.173,x-p,6315611,J)}if(c<0)for(let[l,h]of[[-31,-19],[-13.9,Ft.bay]])s.b(-14.25,3.62,(l+h)/2,8.5,.36,h-l,4736837,J);else for(let[l,h]of[[-31,X.north],[X.south,22]])s.b(14.25,3.62,(l+h)/2,8.5,.36,h-l,4736837,J);s.b(18.49*c,8.9,-4.5,.18,10,53,6769475,Ee);for(let l of[-16,-9,-2,5,12,17])for(let h of[5.9,9.2,12.5])s.b(18.61*c,h,l,.13,1.82,1.32,Ii),s.b(18.69*c,h,l,.05,1.61,1.14,r()<.13?12227427:2502713,pn),s.b(18.76*c,h-.96,l,.52,.12,1.63,Mn),s.b(18.74*c,h,l,.055,.056,1.21,Mn);o()}for(let{id:c,side:l,z:h,size:f}of Vr){let u=c==="garage",p=c==="diner",x=c==="hotel",b=p?Nc:c==="pharm"?10483116:u?v0:ao,m=x||c==="rialto";for(let d of u?[10]:[10,18.5]){s.b(l*d,3.31,h,.42,.62,f+.28,m?co:Mn),s.b(l*d,2.984,h,.43,.042,f+.12,b,j);for(let g of[-1,1]){let w=h+g*(f/2+.056);s.b(d*l,1.58,w,.44,2.94,.16,m?In:Nr),s.b(d*l,1.64,w-g*.062,.46,2.78,.028,b,j)}d===18.5?(s.label(l*(d+.224),3.31,h,2.67,.49,e[c==="pharm"?"pharm":x?"laurel":p?"diner":c==="auto"?"shop":"theater"],l*Cn/2),s.label(l*(d-.224),3.31,h,2.08,.4,e[l>0?"yard":"alley"],-l*Cn/2)):s.label(l*10.23,3.29,h,1.21,.42,e.st,l*Cn/2),i(d*l,2.9,h,3,b,.35)}if(c==="pharm"){Zm(n,t,e,i);continue}if(!(u||x||p)){if(c==="auto"){Xm(n,t,e,i);continue}for(let d of[1]){let g=h+d*(f/2-.034);for(let w of[.4,1.26,2.92])s.b(l*14.25,w,g,8.19,.095,.09,In);for(let w of[11.2,13.3,15.32,17.31]){s.b(l*w,1.65,g,.13,3.19,.14,In),s.b(l*w,1.86,g-d*.081,.66,1.81,.11,8006952);for(let S of[1.12,2.61])s.b(l*w,S,g-d*.141,.67,.04,.036,In);for(let S of[-1,1])s.b(l*w+S*.105,1.87,g-d*.149,.07,.96,.026,ao,j,0,0,S*.24)}for(let w of[11.97,14.25,16.53])s.b(l*w,3.26,g-d*.29,.12,.18,.15,Mn),s.b(l*w,3.1,g-d*.29,.095,.16,.1,b,j)}s.b(-14.25,.148,h,8.46,.013,2.51,7481377,At);for(let d of[-1,1])s.b(-14.25,.158,h+d*1.12,8.46,.013,.052,In);for(let d=0;d<14;d++)for(let g of[-1,1])s.s(-10.51-d*.57,3.18,h+g*1.14,.1,.1,.1,16768674,j);for(let d of[12,16.5])a(l*d,3.23,h+.87,b,1.22);o()}}s.b(-14.25,.144,2,8.47,.012,13.8,13420728,ia),s.b(-14.25,3.41,2,8.39,.08,13.9,6515043);for(let c of[-4.706,8.7]){s.b(-14.25,1.68,c,7.9,3.08,.06,3693657);for(let l of[.29,1.41,3.07])s.b(-14.25,l,c,7.99,.06,.095,l>2?Nc:Nr,l>2?j:0)}for(let c of[-10.39,-18.1])for(let l of[-2.24,6.19]){s.b(c,1.28,l,.082,2.28,4.78,3564646);let h=c<-14?.05:-.05;for(let f of[.36,1.32,2.39])s.b(c+h,f,l,.06,.046,4.78,Nr);for(let f=-2;f<=2;f++)s.b(c+h,1.87,l+f*.922,.054,.85,.85,1056547,pn),s.b(c+h,3.01,l+f*.94,.068,.048,.87,Nc,j)}for(let{kind:c,x:l,z:h,w:f,d:u}of Hr)if(c==="booth"){for(let p of[-1,1]){s.b(l,.42,h+p*1.17,f,.51,.81,Mn),s.b(l,.705,h+p*1.17,f,.16,.82,zc),s.b(l,1.03,h+p*1.467,f,.73,.22,zc,0,.085*p),s.b(l,1.4,h+p*1.492,f+.01,.047,.21,zr);for(let x=-3;x<=3;x++)s.b(l+x*.27,1.05,h+p*1.354,.021,.59,.023,7545887,0,.085*p)}s.c(l,.51,h,.135,.72,.135,Nr),s.b(l,.893,h,f*.85,.089,.97,Nr),s.b(l,.95,h,f*.84,.027,.95,zr),s.c(l-.38,1.034,h,.143,.16,.143,zr),s.c(l-.38,1.119,h,.117,.009,.117,co),s.c(l+.26,1.11,h-.245,.089,.29,.089,zc),s.c(l,2.96,h,.034,.91,.034,Mn),s.s(l,2.555,h,.61,.33,.61,zc),s.c(l,2.49,h,.53,.1,.53,16770739,j),i(l,2.41,h,1.54,ao,.53)}else if(c==="counter"){s.b(l,.714,h,f-.105,1.14,u-.12,2389624);for(let p of[.276,.38,1.01,1.105])s.b(l,p,h,f-.05,.038,u-.08,Nr);s.b(l,1.25,h,f,.132,u,zr);for(let p of[-1,1])s.b(l+.17,1.49,h+p*1.27,.33,.36,.34,Nr);s.b(l+.14,1.58,h,.49,.49,.57,Ii),s.b(l+.39,1.68,h,.02,.123,.45,Nc,j)}else if(c==="shelf"){s.b(l,1.33,h,f,2.36,u,Mn);for(let p of[.6,1.2,1.8,2.4])s.b(l,p,h+.32,f,.067,.22,Nr);for(let p=0;p<25;p++){let x=.16+r()*.29;s.c(l-3.14+p*.258,1.23+x*.5,h+.31,.121,x,.121,[zc,zr,4358777,In][p%4])}s.label(l,2.13,h+.332,2.8,.49,e.coffee)}for(let c of[-15.93,-12.58])a(c,3.21,2,Nc,2.62);o(),s.b(14.25,.144,-3,8.47,.012,13.75,11707022,ia),s.b(14.25,.159,-3,8.47,.015,2.84,8661540,At);for(let c of[-1,1]){for(let l of[1.17,1.26])s.b(14.25,.171,-3+c*l,8.46,.012,.047,In);for(let l=0;l<12;l++)s.b(10.43+l*.69,.173,-3+c*.91,.174,.014,.174,In,0,0,Cn/4)}for(let c of[10.391,18.106])for(let l of[-7.32,1.32]){s.b(c,1.782,l,.082,3.28,4.86,co);let h=c<14?.055:-.055;for(let f of[.32,1.19,3.21])s.b(c+h,f,l,.08,.065,4.86,In);for(let f=-2;f<=2;f++)s.b(c+h,2.17,l+f*.92,.053,1.69,.8,7816753),f%2&&s.b(c+h*2.33,2.19,l+f*.92,.11,.59,.15,ao,j)}for(let{kind:c,x:l,z:h,w:f,d:u}of Hr)if(c==="column"){s.b(l,1.75,h,.63,3.28,.63,7760474,J);for(let p of[.36,3.16])s.b(l,p,h,f,.41,u,co);for(let p of[.58,.69,2.95,2.83])s.b(l,p,h,.739,.052,.739,In);for(let p of[-1,1])s.b(l+p*.316,1.762,h,.035,1.85,.056,ao,j)}else if(c==="desk"){s.b(l,.705,h,f-.15,1.16,u-.096,co);for(let p=-2;p<=2;p++)s.b(l+p*.88,.748,h,.747,.72,u-.069,8671287);for(let p of[.255,1.16])s.b(l,p,h,f-.13,.052,u-.028,In);s.b(l,1.308,h,f,.152,u,11574136,J),s.s(l-.826,1.43,h-.329,.212,.16,.212,In),s.b(l+.79,1.63,h,.724,.46,.1,Ii,0,-.15),s.b(l+.79,1.45,h,.12,.2,.14,Ii);for(let p=0;p<5;p++)s.b(l+r()-.62,1.397+p*.007,h+.153,.34,.007,.25,zr,0,r()*.47)}else if(c==="mail"){s.b(l,1.54,h,f,2.77,u,co),s.label(l,2.6,h-.288,3.23,.48,e.reception,Cn);for(let p=-6;p<=6;p++)for(let x=0;x<4;x++)s.b(l+p*.39,1.139+x*.31,h-.28,.354,.27,.039,2170652),r()>.47&&s.b(l+p*.39,1.09+x*.31,h-.301,.22,.105,.05,zr,0,0,r()*.2),s.b(l+p*.39,1.265+x*.31,h-.305,.103,.042,.023,In)}else if(c==="sofa"){s.b(l,.46,h,f,.55,u,2242608),s.b(l,.948,h-.39,f,.74,.32,3165252);for(let p of[-1,1])s.b(l+p*1.63,.76,h,.27,.51,u,3426617);for(let p=-1;p<=1;p++)s.b(l+p,.72,h+.16,.97,.19,.76,4415829);s.c(l,2.397,-9.706,1.225,.13,1.225,In,0,Cn/2),s.c(l,2.397,-9.63,1.064,.033,1.064,zr,0,Cn/2);for(let p=0;p<12;p++)s.b(l+.46*Math.sin(p*Cn/6),2.397+.46*Math.cos(p*Cn/6),-9.603,.036,.09,.02,Ii,0,0,-p*Cn/6);s.line([l,2.397,-9.59],[l-.29,2.68,-9.59],.04,Ii),s.line([l,2.397,-9.59],[l+.18,2.46,-9.59],.05,Ii)}else c==="table"&&(s.b(l,.443,h,f-.42,.57,u-.43,co),s.b(l,.739,h,f,.132,u,8741195),s.b(l,.826,h,.44,.064,.31,zr,0,.3));for(let c of[-6.65,-2.96,.73]){s.c(14.24,3.227,c,.075,.39,.075,In);for(let[l,h]of[[3.04,1.54],[2.9,1.19],[2.76,.84]])s.c(14.24,l,c,h,.129,h,16768938,j),s.c(14.24,l-.063,c,h+.04,.039,h+.04,In);i(14.24,2.653,c,3.19,ao,.64)}o(),s.b(22.99,3.645,-17,9.13,.52,14,6449003,J),s.b(22.99,4.32,-10.126,9.13,.87,.26,6907753,J),s.b(22.99,4.759,-10.126,9.23,.078,.29,In),s.b(18.58,1.27,-23.94,17.67,.52,.13,2576746),s.label(21.33,2.37,-23.843,2.13,1.15,e.p1);for(let c of[12.26,15.75,19.49,23.17,26.71])s.b(c,.15,-21.22,.072,.018,5.51,12691295),c<23&&s.b(c,.151,-12.36,.072,.017,4.52,12691295);for(let c of[12.5,17.7,24.55]){s.b(c,3.234,-17,.63,.34,13.89,7632505,J);for(let l of[-21.25,-16.88,-12.65])a(c,2.93,l,v0,2.7)}for(let c of[-20.31,-19.82,-14.54])s.b(18.86,3.011,c,16.52,.127,.14,7946548);for(let{kind:c,x:l,z:h,w:f,d:u,h:p}of Hr)if(c==="pillar"){s.b(l,1.82,h,f,3.62,u,8618108,J),s.b(l,.91,h,f+.044,1.53,u+.044,3158582);for(let x=0;x<4;x++)s.b(l,.42+x*.321,h,f+.058,.128,u+.058,13867828);s.b(l,1.776,h,f+.011,.158,u+.011,3306134);for(let x of[-1,1])s.label(l,2.27,h+x*.482,.718,.42,e.p1,x>0?0:Cn)}else if(c==="island"){s.b(l,.355,h,f,.44,u,7698297,J);for(let x of[-1,1]){s.b(l,1.55,h+x*1.43,2.54,1.95,2.11,3757650);for(let b of[-1,1]){for(let m=-4;m<=4;m++)s.b(l+b*1.29,1.49,h+x*1.43+m*.189,.213,1.36,.052,5862250);s.c(l+b*.72,2.81,h+x*1.43,.19,.58,.19,Ii);for(let m=0;m<4;m++)s.c(l+b*.72,2.62+m*.121,h+x*1.43,.332,.054,.332,7440262);s.c(l+b*1.67,1.76,h+x*3.29,.12,3.26,.12,Nr),s.c(l+b*1.67,3.412,h+x*3.29,.117,.153,.117,16734234,j)}for(let b of[.63,1.19,2.78])s.b(l+1.65*x,b,h,.058,.056,u-.23,Mn),s.b(l,b,h+3.3*x,f-.11,.056,.058,Mn);for(let b=0;b<29;b++)s.b(l+1.65*x,1.68,h-3.212+b*.23,.034,2.22,.034,Mn);for(let b=0;b<15;b++)s.b(l-1.61+b*.23,1.68,h+3.3*x,.036,2.22,.036,Mn);s.label(l,1.751,h+3.35*x,1.43,.764,e.live,x>0?0:Cn),s.label(l+x*1.716,1.637,h,1.58,.43,e.danger,x*Cn/2),i(l,3.164,h+x*1.38,3.82,4635391,.54)}}else if(c==="crate"){s.b(l,p/2+.134,h,f,p,u,7163959,J);for(let x of[-1,1])s.b(l,.923,h+x*(u/2-.096),f+.031,p,.119,11239767),s.b(l+x*(f/2-.096),.923,h,.137,p,u+.03,10449228),s.b(l,.921+.669*x,h,f+.041,.113,u+.067,9660747),s.line([l+x*(f/2+.03),.25,h-u/2+.1],[l+x*(f/2+.03),1.563,h+u/2-.1],.113,9597526,0,!0),s.label(l,1.027,h+x*(u/2+.022),f*.47,.32,e.electric,x>0?0:Cn)}o();for(let c of[-1,1]){s.frame(c*27.5,0,0,-c*Cn/2,()=>{let l=c<0?[[-30.5,-17.6],[-14.4,30.5]]:[[-30.5,Jt.top-Jt.half],[Jt.top+Jt.half,30.5]];s.b(0,8.856,-.43,61,11.7,.86,5589061,Ee);for(let[h,f]of l)s.b((h+f)/2,1.456,-.43,f-h,3.1,.86,5589061,Ee),s.b((h+f)/2,.59,.048,f-h,.151,.222,Mn);for(let h of[3.83,4.14,10.31,14.61])s.b(0,h,.048,59,.151,.222,Mn);for(let h=-5;h<=5;h++){let f=h*4.03;if(h===-4&&c===1)Wm(n,t,e,i);else if(h%2===0&&!(c===-1&&h===-4)){s.b(f,1.719,.04,3.53,3.23,.103,Ii),s.b(f,1.698,.105,3.2,2.97,.04,4277575);for(let u=0;u<15;u++)s.b(f,.29+u*.193,.136,3.21,.042,.032,6711653);s.b(f,3.43,.27,3.83,.119,.73,Mn)}else if(h%2!==0){for(let u of[-1,1])s.c(f+u*.91,7.26,.116,.108,14.5,.108,Mn);s.b(f,1.61,.127,1.39,1.657,.21,4412753),s.label(f,1.72,.24,.857,.441,e.live)}for(let u of[5.46,8.47,11.97]){s.b(f,u,.045,2.49,1.687,.203,Ii),s.b(f,u,.155,2.35,1.48,.062,r()<.095?10848355:1713713,pn);for(let p of[-.58,.009,.58])s.b(f+p,u,.199,.077,1.52,.072,Mn);s.b(f,u,.201,2.39,.073,.077,Mn),s.b(f,u-.841,.156,2.59,.104,.41,7432544,J)}}for(let h of[-14,-7,1,9,15])s.b(h,3.846,.691,.217,.15,1.49,Ii),s.b(h,3.756,1.369,.737,.23,.479,Mn),s.b(h,3.616,1.369,.635,.087,.387,c*h>0?ao:v0,j),i(26.129*c,3.49,c*h,3.81,c*h>0?16753998:v0,.69)});for(let l of c===1?[-6,6,14]:[-14,-5,7,13])for(let h of[0,.23])for(let f=0;f<9;f++){let u=p=>[c*(18.43+p*1.02),6.73+h-Math.sin(p*Cn/9)*1.36,l+p*.246+h];s.line(u(f),u(f+1),.036,Ii,0,!0)}for(let l=0;l<68;l++){let h=c*(18.8+r()*8.32),f=r()*35-17.42;s.b(h<bt.wall&&h>bt.lip-.3&&Math.abs(f-bt.z)<bt.half+.22?h-4.26:h,.159,f,.124+r()*.19,.016,.119+r()*.19,r()<.28?11707791:3881269,J,0,r()*Cn)}for(let l of[-1,1]){if(c===1&&l===-1)continue;let h=c===1?18:l*19;s.label(c*22.81,2.52,h-l*.024,4.3,.79,e[c===1?"yard":"alley"],l===1?Cn:0)}o()}}var ei=Math.PI,Ne=1448219,Re=4276549,qi=9537657;var Jm=15244081,Lf=16774082;function $m(n=!1){let t=n?1024:2048,e=Tn(t,t),i=ln(753);n&&e.scale(.5,.5);let r={};function s(a,c,l,h,f,u,p,x,b=!0,m=!1){if(r[a]=[(c+2)/2048,1-(l+f-2)/2048,(h-4)/2048,(f-4)/2048],e.save(),e.translate(c,l),e.fillStyle=x,e.fillRect(0,0,h,f),e.beginPath(),e.rect(0,0,h,f),e.clip(),e.strokeStyle=p,e.shadowColor=p,e.shadowBlur=b?n?8:16:0,e.lineWidth=4,e.strokeRect(10,10,h-20,f-20),e.textAlign="center",e.textBaseline="middle",e.fillStyle=p,m)for(let d=0;d<u.length;d++){e.font="bold 177px sans-serif",e.fillStyle=d===2?"#ffa359":p,e.shadowColor="#ff2800",e.shadowBlur=n?16:32;for(let g=0;g<3;g++)e.fillText(u[d],h/2,(d+.53)*f/u.length,h*.76)}else e.font=(a==="diner"?"italic ":"")+"bold "+Math.round(f*.71)+"px sans-serif",e.fillText(u,h/2,f*.542,h*.92),b&&e.fillText(u,h/2,f*.542,h*.92);e.shadowBlur=0,e.fillStyle="rgba(10,5,10,.36)";for(let d=0;d<h*f/220;d++)e.fillRect(i()*h,i()*f,i()*6,1+i()*4);e.restore()}s("hotel",0,0,208,1024,"HOTEL","#ffecd2","#8c251d",!0,!0),s("diner",220,0,925,220,"NIGHT OWL","#bafff4","#10454b"),s("laurel",220,230,1220,166,"L A U R E L    H O T E L","#ffe2a6","#6f3020"),s("pharm",220,410,1e3,164,"PHARMACY","#bbcbc3","#233231",!1),s("shop",220,580,1030,190,"EAST END AUTO","#d6a077","#382a24",!1),s("danger",220,780,752,165,"KEEP  OUT","#e7d7bd","#7d3225",!1),s("st",0,1040,718,182,"MERCER  ST","#bcdaca","#0f4844",!1),s("electric",0,1240,940,208,"\u26A1  M I L L H A V E N","#b5c4c3","#2c434b",!1),s("plate",0,1460,410,170,"NJ \u2022 973","#332d1b","#c5b781",!1),s("garage",0,1640,1050,190,"P A R K I N G   \u2192","#9cd7ee","#202e43"),s("warning",1080,1060,756,285,"QUARANTINE","#181b19","#e2af53",!1),s("cafe",1080,1370,686,184,"D I N E R","#ffb99b","#7b231c"),s("theater",1080,1570,840,224,"R I A L T O","#f2bd7f","#663026"),s("stop",1510,0,456,456,"STOP","#ebddd1","#99251f",!1),s("yard",1290,465,730,136,"UTILITY   YARD","#e7c486","#283232",!1),s("alley",1290,620,730,136,"SERVICE   ALLEY","#bbd2d9","#192a31",!1),s("coffee",1290,776,730,160,"C O F F E E   \u2022   24 HR","#ffd198","#6e2625"),s("reception",0,1850,890,175,"R E C E P T I O N","#f6cb85","#472a1f",!1),s("exit",905,1850,465,175,"EXIT","#e6ffec","#13645b"),s("p1",1380,1850,310,175,"P1","#e6ecf0","#144664",!1),s("live",1705,1850,327,175,"\u26A1  04","#222123","#dca745",!1),s("power",428,1462,635,161,"\u26A1  ELECTRIC","#fff3cc","#0f3c44",!1),s("dispatch",225,952,673,78,"D I S P A T C H","#ffce71","#352915"),s("stockroom",915,952,735,78,"S T O C K R O O M","#94fbe2","#183c38"),s("unit",748,1040,284,170,"04","#fbca51","#183035",!1),s("prescriptions",1161,0,318,100,"Rx  PICKUP","#cffff1","#10473f",!1),s("firstAid",1161,110,318,100,"FIRST AID","#eaffee","#216053",!1),s("stairs",1660,951,382,78,"STAIRS  /  02","#ffe0a5","#513116",!1),s("floorTwo",1258,245,232,201,"02","#ffcf7c","#233334",!1),s("supply",1778,1370,260,93,"SUPPLY","#dcffeb","#1e453f",!1),s("parts",1860,1060,178,76,"PARTS","#ffe898","#482611",!1),s("bay",1860,1142,178,76,"LIFT 01","#b9ebff","#153653",!1),s("oil",1860,1226,178,76,"OIL","#ecdfa5","#842b20",!1),s("service",977,788,298,119,"SERVICE","#f1d6a2","#73281a",!1);let o=new en(e.canvas);return o.anisotropy=n?1:4,{map:o,uv:r}}async function jm(n,t,e,i){let r=ln(72),s=[],o=(d,g,w,S,T,_=.6)=>s.push({x:d,y:g,z:w,size:S,color:T,strength:_}),a=new Ot,c=()=>{n.add(a.mesh(t)),a=new Ot},l=new Ot,{x:h,z:f,r:u}=Be;for(let[d,g,w,S]of[[-13.5,13.5,-46.5,f-u],[-13.5,13.5,f+u,38.5],[-13.5,h-u,f-u,f+u],[h+u,13.5,f-u,f+u]])l.b((d+g)/2,-.031,(w+S)/2,g-d,.06,S-w,4540496,ym);let p=l.mesh(t);n.add(p);function x(d,g,w,S){let T=d;for(let _=1;_<=12;_++){let v=_/12,M=[d[0]+v*(g[0]-d[0]),d[1]+v*(g[1]-d[1])-w*v*(1-v)*4,d[2]+v*(g[2]-d[2])];a.line(T,M,S,1381660,0,!0),T=M}}for(let d of[-1,1]){for(let g=-19;g<15;g++)if(a.b(8.46*d,.014,g*2,3.87,.253,1.979,7827818,J),a.b(6.51*d,.036,g*2,.24,.27,1.988,9736330,J),g%4===0){a.b(6.15*d,.006,g*2,.43,.02,.79,Ne);for(let w=-4;w<=4;w++)a.b(6.15*d,.022,g*2+w*.08,.42,.016,.034,qi)}for(let g=0;g<270;g++){let w=(r()**.42*8.5+1)*d,S=r()*54-31,T=Math.hypot(w-h,S-f)<.98?w+1.98:w,_=Math.abs(T)>6.41?.164:.018;if(g%4===0)a.b(T,_,S,.12+r()*.19,.008,.23,r()>.35?11249306:7297098,J,0,r()*6);else{let v=.026+r()**4*.19;a.r(T,_,S,v*1.8,v,v*1.25,r()>.4?6710886:3682092,J,0,r()*6,r())}}for(let g of[-28,-12,10,19])if(!Vr.some(w=>w.side===d&&Math.abs(g+.75-w.z)<w.size/2+1.5))for(let w=0;w<6;w++){let S=d*(8.45+r()),T=g+1.55*r(),_=.45+r()*.46;a.r(S,.13+_/2,T,.62,_,.68,2500911,0,.1,r()*4,.12),a.c(S,.19+_,T,.18,.14,.18,1776672)}}for(let[d,g]of[[1,7],[-3,-16],[3,-28]]){a.c(d,.002,g,.95,.022,.95,Re),a.ring(d,.012,g,.86,.86,.089,Ne,0,ei/2);for(let w=-3;w<=3;w++)a.b(d+w*.086,.018,g,.03,.01,.54,Ne)}c(),await i("Raising the storefronts",55);function b(d,g,w,S,T,_,v){let M=w*3.28+4.6;if(d==="theater"){a.b(0,(M+11.18)/2,-4.08,g,M-11.18,8.16,S,Ee);return}let y=d==="hotel"?9732461:7170661,E=_?3.45:0,A=T&&d==="pharm";if(A){let N=Tt+.15+2.8;a.b(0,(M+N)/2,-4.08,g,M-N,8.16,S,Ee)}else v?(a.b(0,(M+4.72)/2,-4.08,g,M-4.72,8.16,S,Ee),d==="shop"&&a.b(0,4.07,-.154,g,1.3,.27,S,Ee)):T?zm(a,e,M,E,S):a.b(0,(M+E)/2,-4.08,g,M-E,8.16,S,Ee);a.b(0,_?3.59:2,.05,g,_?.84:4.01,.21,Re,J);for(let N of[3.97,4.25,M-.68,M-.24,M])T&&N===4.25||(a.b(0,N,.13,g+.05,.18,.53,y,J),a.b(0,N-.135,.22,g+.07,.07,.48,Ne));let P=Math.max(2,Math.round(g/2.76)),D=g/P;for(let N=0;N<P;N++){let G=(N+.5)*D-g/2;if(!A&&(!_||Math.abs(G)-D/2>=_/2-.05)){a.b(G-D/2,2,.25,.34,4.08,.58,y,J),a.b(G,1.74,.175,D-.38,2.84,.094,1053981,pn);for(let U=-1;U<=1;U++)a.b(G+U*(D-.45)/2,1.72,.239,.065,2.91,.08,qi);if(a.b(G,2.61,.245,D-.41,.1,.08,Re),d==="garage"||d==="shop"){a.b(G,1.73,.3,D-.31,2.93,.11,4407878);for(let U=0;U<14;U++)a.b(G,.41+U*.198,.37,D-.34,.047,.044,7630967)}else if(r()>.27)for(let U=0;U<3;U++)a.b(G,.73+.61*U,.31+U*.025,D-.1,.22,.072,U===0?7819834:5849908,J,0,0,(r()-.5)*.44)}for(let U=0;U<w;U++){if(T&&U===0&&Math.abs(G)<1.3)continue;let et=5.86+U*3.28,lt=r()<.09;a.b(G,et,.065,1.68,2.41,.17,Ne),a.b(G,et,.173,1.39,2.12,.065,lt?11961688:1054500,lt?j:pn);for(let dt of[-1,1])a.b(G+.79*dt,et,.174,.12,2.27,.19,y,J),a.b(G,et+dt*1.173,.21,1.88,.145,.42,y,J);if(a.b(G,et+.11,.23,1.51,.079,.102,Re),a.b(G,et,.23,.055,2.27,.08,Re),r()<.19&&U>0&&!T&&Math.abs(G)>3.3){a.b(G,et-.83,.47,1.02,.59,.69,8617589);for(let dt=-2;dt<=2;dt++)a.b(G,et-.83+dt*.084,.821,.89,.027,.015,Re)}}N%2===0&&a.b(G,M+.68,-1.5,1.9,1.26,1.5,Re)}let F=Wr-Sn,B=Tt+.15;a.b(0,B-.051,F/2,g,.102,F,5263705,J);for(let N of[-6.89,-3.44,0,3.44,6.89])a.b(N,B+.012,F/2,.052,.029,F,qi);if(a.b(0,B+.008,F-.057,g,.023,.096,14791793),d==="hotel"||d==="theater"){a.b(0,3.56,1.49,g-.58,.88,2.75,5841956);for(let N of[3.08,3.23,3.95,4.08])a.b(0,N,1.59,g-.44,.058,2.74,16749384,j);a.label(0,3.605,2.88,g*.62,.64,e[d==="hotel"?"laurel":"theater"]);for(let N=0;N<30;N++)a.s((N-14.5)*(g-.64)/30,3.13,2.89,.08,.08,.08,Lf,j);if(d==="hotel"){for(let N of[7.7,12.79])a.b(0,N,1.25,.3,.17,2.42,Re);a.b(0,10.45,2.27,.48,6.58,1.47,10429718);for(let N of[-1,1])a.label(N*.247,10.45,2.27,1.38,6.39,e.hotel,N*ei/2),a.b(N*.23,10.45,3,.054,6.45,.054,16738116,j);a.b(0,10.45,3,.092,6.41,.052,16729381,j)}}else{for(let G=0;G<22;G++){let U=(G+.5-11)*g/22,et=G%3===0?10326660:d==="diner"?2114634:3291461;a.b(U,3.534,1.413,g/22,1.115,2.674,et),a.b(U,3.137,2.763,g/22,.316,.147,et)}if(a.b(0,3.67,2.768,g-.41,.793,.105,2106412),T&&d==="pharm")for(let G of[-1,1])a.b(G*5.58,3.66,2.839,.53,.15,.072,7929816,j),a.b(G*5.58,3.66,2.837,.15,.53,.068,7929816,j);if(a.label(0,3.656,2.836,Math.min(g-.6,d==="diner"?5.6:7.9),.706,e[d]),d==="diner"){for(let G of[3.21,4.09])a.b(0,G,2.837,g-.28,.049,.061,5373951,j);a.b(-4.95,7.96,1.53,.28,.95,2.8,Ne);for(let G of[-1,1])a.label(-4.95+G*.15,7.96,1.53,2.75,.83,e.cafe,G*ei/2)}}a.c(g/2-.46,M/2,.32,.128,M,.128,Ne);for(let N=0;N<5;N++)a.b(g/2-.46,N*3.19+.64,.32,.187,.12,.187,Re)}for(let d of[-1,1]){let g=d>0?["shop","garage","hotel","pharm","electric"]:["pharm","theater","diner","shop","garage"],w=[6637378,6448235,8411467,7628901,5457992];for(let S=0;S<5;S++){let T=-32+S*14+(d>0?1:6);a.frame(d*10.35,0,T,-d*ei/2,()=>b(g[S],14,[6,4,6,4,6][S],w[S],d===-1&&T===2||d===1&&T===11,Vr.find(_=>_.side===d&&_.z===T)?.size??0,d===-1&&T>=16)),c()}}Nm(n,t),o(-13.62,6.19,2,3.4,16759648,.56),o(13.62,6.19,11,3.4,7929803,.44),await i("Placing vehicles",64);for(let d of[-1,1]){for(let w=-3;w<=3;w++){let S=w*9,T=d*(39+r()*12),_=12+r()*27;a.b(S,_/2,T,9,_,9,4275776,Ee);for(let v=0;v<Math.floor(_/3.5);v++)for(let M=-1;M<=1;M++){let y=r()<.09;a.b(S+M*2.5,v*3.5+1.5,T-4.52*d,1.53,2.25,.12,y?13080418:Ne,y?j:pn)}a.b(S,_+.8,T,4,1.6,4,Re),a.c(S-2,_+2,T,.13,6,.13,Ne)}let g=d<0?-31.2:22.2;a.frame(0,0,g,d<0?0:ei,()=>{let w=d>0?10.15:10.5;for(let S=-3;S<=3;S++){let T=Math.max(-w,S*3-1.5),_=Math.min(w,S*3+1.5);a.b((T+_)/2,.59,0,_-T-.02,1.18,.65,7762282,J),a.b((T+_)/2,1.15,0,_-T,.18,.76,12558425),a.c(S*3,1.69,0,.09,3.5,.09,Ne);for(let v=0;v<12;v++)for(let M of[-1,1]){let y=S*3+M*(v*.25-1.5),E=Math.max(0,-w-y*M),A=Math.min(1.5,w-y*M);E<A&&a.line([y+M*E,1.23+E*2.05/1.5,0],[y+M*A,1.23+A*2.05/1.5,0],.018,Re,0,!0)}}a.b(0,3.28,0,2*w,.054,.054,Re),a.label(0,1.92,.13,3.5,1.1,e.warning);for(let S of[-6,6])a.label(S,.68,.34,2.36,.5,e.danger),a.c(S,3.5,0,.2,.32,.2,16723474,j),o(S,3.5,g,1.9,16720905)})}c();for(let[d,[g,w]]of Yr.entries()){let S=Math.sign(g),T=g-S*1.02;a.c(g,3.5,w,.22,7,.22,5062711),a.c(g,.62,w,.38,1.3,.38,Re),a.b(g,6.78,w,2.25,.14,.18,4668210);for(let _ of[-.9,.05,.87])if(a.c(g+_,6.94,w,.1,.33,.1,Ne),d+2<Yr.length){let[v,M]=Yr[d+2];x([g+_,7,w],[v+_,7,M],.9+_*.22,.033)}d%2===0&&(x([g,6.5,w],[-g,6.65,w-7],1.28,.038),x([g,6.58,w],[-g,6.71,w-7],1.54,.018)),a.line([g,5.08,w],[T,5.96,w],.079,Re),a.b(T,5.97,w,.75,.17,.48,Re),a.b(T,5.846,w,.63,.084,.39,d===0||d===5?13627647:Lf,j),o(T,5.74,w,4.8,d===0||d===5?9293567:16757583,.74),o(T,5.79,w,1.6,16769442,.99),d%2&&(a.b(g,3.3,w,1.55,.42,.12,Re),a.label(g,3.3,w+.063,1.48,.39,e.st),a.b(g,2.26,w,.78,.78,.13,Ne),a.label(g,2.26,w+.067,.75,.75,e.stop)),a.b(g,1.3,w,.25,.31,.25,Jm)}for(let d of[5.6,7.9,10.2])o(7.6,d,-2.56,5,16722702,.4);o(8,3.1,-3,8,16734742,.41),o(-8.7,3.32,2,7,1697528,.44),c();function m(d){a.b(0,.5,0,2.36-.25,.32,5.5,Ne),a.b(0,(1.33+.49)/2,0,2.36,1.33-.49,5.5,d),a.b(0,1.33,2.75-.73,2.36-.12,.132,1.35,d,0,.064),a.b(0,1.33+.41,.06,2.36-.15,.91,1.84,d),a.b(0,1.33+.454,1.03,2.36-.37,.773,.094,2307397,pn,-.34),a.b(0,1.33+.46,1.11,.04,.782,.058,Ne,0,-.34),a.b(0,1.33+.895,.087,2.36+.025,.136,1.95,d),a.b(0,1.33+.865,1.098,2.36-.12,.063,.224,Ne,0,.12);for(let _ of[-1,1])a.b(_*1.14,1.071,.02,.068,.094,2.78,qi),a.b(_*1.191,1.798,-1.25,.041,1.45,.035,Re),a.b(_*1.195,2.41,-1.86,.048,.039,1.629,qi),a.b(_*1.198,1.28,-1.86,.054,.094,1.627,Re),a.b(_*.987,1.363,1.385,.079,.061,.42,Re);a.b(0,1.33+.44,-.9,2.36-.39,.684,.07,Ne,pn,.19);for(let _ of[-1,1]){a.line([_*(2.36/2-.101),1.33+.11,1.22],[_*(2.36/2-.101),1.33+.89,.876],.109,d,0,!0),a.b(_*(2.36/2-.057),1.33+.48,.035,.038,.683,1.61,1319986,pn),a.b(_*(2.36/2-.024),1.33+.48,.033,.08,.772,.082,d),a.b(_*(2.36/2+.01),1.33-.08,.19,.052,.043,.29,qi),a.b(_*(2.36/2+.053),1.33+.18,.9,.42,.06,.06,Ne),a.b(_*(2.36/2+.22),1.33+.28,.89,.18,.24,.135,Re),a.b(_*(2.36/2-.28),1.33-.23,2.75+.05,.4,.29,.088,Ne),a.b(_*(2.36/2-.24),1.33-.24,-2.75-.037,.36,.2,.08,11217174,j),a.b(_*.26,1.33+.16,1.184,.63,.035,.045,Ne,0,0,0,.22),a.c(_*.88,1.33-.22,2.75+.102,.3,.107,.3,Lf,j,ei/2),a.ring(_*.88,1.33-.22,2.75+.166,.36,.36,.25,qi),a.b(_*.88,1.33-.47,2.75+.075,.26,.09,.056,16748822,j);for(let v of[-1,1]){let M=v*1.8399999999999999,y=(2.36/2-.104)*_,E=.494;a.b(y,E*1.8,M,.51,.24,E*2.37,d),a.c(y,E,M,E*2,.39,E*2,1053721,0,0,0,ei/2),a.c(y+.201*_,E,M,E*1.21,.026,E*1.21,Re,0,0,0,ei/2),a.ring(y+.22*_,E,M,E*1.22,E*1.22,.44,qi,0,0,ei/2);for(let A=0;A<6;A++)a.b(y+.24*_,E+Math.cos(A*ei/3)*E*.34,M+Math.sin(A*ei/3)*E*.34,.035,.054,.054,Ne)}}{a.b(0,1.68,-1.85,2.36,1.84,1.76,d),a.b(0,2.58,-1.85,2.36+.04,.09,1.89,qi);for(let _ of[-1,1])a.label(_*(2.36/2+.012),1.87,-1.85,1.69,.385,e.electric,_*ei/2),a.b(_*.87,1.66,-2.75-.038,.049,1.59,.061,qi);a.b(0,2.398,.12,1.42,.152,.28,Ne);for(let _=-2;_<=2;_++)a.b(_*.28,2.412,.23,.24,.12,.1,13458199)}a.b(0,1.33-.237,2.75+.04,1.23,.456,.12,Ne);for(let _=-2;_<=2;_++)a.b(0,1.33-.24+_*.077,2.75+.11,1.18,.026,.032,qi);a.b(0,.47,2.75+.075,2.36+.072,.163,.23,Re),a.b(0,.48,-2.75-.06,2.36+.045,.14,.18,Re),a.label(0,.47,2.75+.196,.45,.174,e.plate),a.label(0,.68,-2.75-.08,.45,.174,e.plate,ei);{for(let _ of[-.59,.59])a.b(_,.89,2.75+.25,.067,.86,.109,Re);a.b(0,1.28,2.75+.249,1.24,.067,.073,Re),a.b(0,.66,2.75+.249,1.24,.067,.073,Re)}}for(let{x:d,z:g,w,kind:S}of qr){if(S==="divider"){a.b(d,.28,g,w,.56,.66,9209726,J),a.b(d,.66,g,w,.399,.38,8552310,J);for(let T of[-1,1]){a.b(d,.687,g+T*.197,w,.26,.04,Ne);for(let _=0;_<Math.floor(w/.38);_++)a.b(d-w/2+.21+_*.38,.687,g+T*.226,.169,.287,.021,Jm,0,0,0,.49)}}else if(S==="bin"){a.b(d,.72,g,1.61,1.38,3.24,2510923),a.b(d,1.46,g,1.71,.16,3.37,Ne);for(let T=-3;T<=3;T++)a.b(d,.76,g+T*.46,1.69,1.27,.057,4088920)}else{let T=S==="truck",_=S==="wreck",v=_?4471605:d>23?6255223:d>18?6567479:d>9?5398620:d>0?5466487:6960176;if(a.frame(d,Math.abs(d)>6.4?.14:0,g,T?0:_?-.056:ei+(Math.abs(d)<6?.065:.016),()=>{T?(m(d>0?14276797:5857362),d>0&&Fm(a,e)):ca(a,v,_,e.plate)}),T&&d>0)for(let M of[-1,1])o(d+M*.89,2.43,g+.79,1.68,16754232,.67);if(T)for(let M of[-1,1])o(d+.88*M,1.11,g+3.01,3.3,16760675,.77),o(d+.88*M,1.11,g+3.03,1.4,16773044,.95)}c()}return await i("Opening the side streets",68),Km(n,t,e,o),Im(n,t,o),{glows:s,floor:p,syncCellar:Rm(n,t,o),syncFreight:Hm(n,t,o),syncRecord:Gm(n,t,o),syncItems:Om(n,t,e)}}function Qm(n,t,e,i=!1){let r=ln(451),s={value:0},o={value:1},a=[],c=[];function l(p,x,b,m,d,g,w,S){(p===2||p===4?c:a).push([x,b,m,d,g,(w>>16)/255,(w>>8&255)/255,(w&255)/255,S,p,r(),r()])}for(let{x:p,y:x,z:b,size:m,color:d,strength:g}of e)l(0,p,x,b,m,m,d,g),g>.72&&l(0,p,x,b,m*1.4,m*.097,d,g*.5);for(let{x:p,z:x,kind:b}of qr)if(b==="wreck"){for(let m=0;m<(i?48:85);m++){let d=.38+r()*1.42;l(1,p+r()*1.63-.815,1.02,x+1.61+(r()-.5)*1.29,d,d*(1.2+r()),16736263,.88)}for(let m=0;m<(i?18:32);m++)l(2,p+r()-.5,2.02,x+1.62,2+r()*2,3.5+r()*2,2762540,.43);for(let m=0;m<(i?44:88);m++)l(3,p+r()*2-1,1,x+1.65,.024,.11,16757290,.98);l(0,p,2,x+2.49,9,9,16731402,.65),l(0,p,1.55,x+2.49,4,4,16736267,.8)}for(let p=0;p<(i?16:28);p++)l(4,r()*18-9,.39+r()*1.7,r()*55-31,6+r()*8,1+r()*3,10005181,.19);for(let p of[c,a]){let x=new dc,b=new hi(1,1);x.index=b.index,x.attributes=b.attributes;let m=new pc(new Float32Array(p.flat()),12,1);x.setAttribute("origin",new cs(m,3,0)),x.setAttribute("size",new cs(m,2,3)),x.setAttribute("tint",new cs(m,4,5)),x.setAttribute("param",new cs(m,3,9)),x.instanceCount=p.length;let d=new ye({transparent:!0,depthWrite:!1,blending:p===a?Zs:Ar,uniforms:{t:s,noiseMap:{value:t}},vertexShader:`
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
      }`}),g=new un(x,d);g.frustumCulled=!1,g.renderOrder=p===a?4:3,n.add(g)}let h=[];for(let p=0;p<(i?1100:2600);p++){let x=r()*32-16,b=r()*17,m=r()*32-16;h.push(x,b,m,x,b,m)}let f=new He;f.setAttribute("position",new re(h,3));let u=new Xs(f,new ye({transparent:!0,depthWrite:!1,uniforms:{t:s,amount:o},vertexShader:`uniform float t,amount;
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
    }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.7,.82,.96,a);}"}));return u.frustumCulled=!1,u.renderOrder=7,n.add(u),{clock:s,rain:u,rainOn:o}}var M0=class{constructor(t,e,i){K(this,"renderer");K(this,"world",new Ws);K(this,"camera",new hn(63,1,.045,150));K(this,"mirrorCam",new hn);K(this,"target",new wi(512,288,{depthBuffer:!0}));K(this,"material");K(this,"street");K(this,"fx");K(this,"quality",1);K(this,"w",1);K(this,"h",1);K(this,"compact");this.compact=i,this.quality=i?0:1,this.renderer=new Zh({canvas:t,context:e,antialias:!i,alpha:!1}),this.renderer.autoClear=!1,this.renderer.debug.onShaderError=()=>{Fi.fail("Graphics setup failed","The browser couldn\u2019t draw the scene. Retry with low graphics or open the private link in Safari.")},this.resize()}async prepare(){await ji("Painting street signs",26);let t=$m(this.compact);await ji("Creating road textures",37);let e=_m(this.compact?256:512);this.material=vm(t.map,e,this.target.texture),this.world.add(Mm(e)),await ji("Building Mercer Street",47),this.street=await jm(this.world,this.material,t.uv,ji),await ji("Adding weather",71),this.fx=Qm(this.world,e,this.street.glows,this.compact),this.resize()}resize(){let t=this.w=Math.max(1,window.innerWidth),e=this.h=Math.max(1,window.innerHeight),i=Math.min((this.compact?[.86,1,1.35]:[.65,1,1.5])[this.quality],devicePixelRatio,this.compact?[860,1120,1360][this.quality]/Math.max(t,e):[480,900,1260][this.quality]/e,2300/t);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(Math.round(t*i),Math.round(e*i),!1),this.quality>0&&this.target.setSize(Math.max(1,Math.round(t*i*.46)),Math.max(1,Math.round(e*i*.46)))}view(t,e,i,r,s,o,a){let c=this.camera;c.position.set(t,e,i),c.rotation.set(s,-r,o,"YXZ"),c.fov!==a&&(c.fov=a,c.updateProjectionMatrix())}draw(t,e){let{renderer:i,camera:r,mirrorCam:s,material:o}=this;this.fx.clock.value=o.uniforms.t.value=t;let a=r.position.y<-.36;this.fx.rain.visible=e&&!a,o.uniforms.wet.value=+e,o.uniforms.reflectOn.value=+(this.quality>0&&!a),this.quality>0&&!a&&(s.copy(r),s.position.y=-r.position.y,s.rotation.x=-r.rotation.x,s.rotation.z=-r.rotation.z,this.street.floor.visible=!1,o.uniforms.mirror.value=null,this.fx.rain.visible=!1,i.setRenderTarget(this.target),i.clear(),i.render(this.world,s),this.street.floor.visible=!0,this.fx.rain.visible=e,o.uniforms.mirror.value=this.target.texture,i.setRenderTarget(null)),i.clear(),i.render(this.world,r)}};var S0=class{constructor(){K(this,"ctx");K(this,"master");K(this,"bed");K(this,"drops");K(this,"buffer");K(this,"plantVoices",[]);K(this,"plantTick",-1);K(this,"muted",!1);K(this,"volume",.65)}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.state!=="closed"&&this.ctx.resume().catch(()=>{});return}try{let t=this.ctx=new AudioContext,e=t.createDynamicsCompressor();e.threshold.value=-12,e.ratio.value=5,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(e).connect(t.destination),this.bed=t.createGain(),this.bed.gain.value=0,this.bed.connect(this.master);let i=this.buffer=t.createBuffer(1,t.sampleRate*3,t.sampleRate),r=i.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1;for(let s of[49,49.26,73.42,98.12,146.83]){let o=t.createOscillator(),a=t.createGain();o.frequency.value=s,a.gain.value=s>90?.013:.036,o.connect(a).connect(this.bed),o.start()}for(let s of[310,2800]){let o=t.createBufferSource(),a=t.createBiquadFilter(),c=t.createGain();o.buffer=i,o.loop=!0,a.type="bandpass",a.frequency.value=s,a.Q.value=.43,c.gain.value=s>1e3?.048:.11,s>1e3&&(this.drops=c),o.connect(a).connect(c).connect(this.bed),o.start()}}catch{this.ctx=void 0}}levels(t,e,i=!1){if(!this.ctx||!this.master||!this.bed||!this.drops)return;let r=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.volume,r,.03),this.bed.gain.setTargetAtTime(t?1:0,r,.13),this.drops.gain.setTargetAtTime(e?i?.011:.048:0,r,.17)}machinery(t){let e=this.ctx,i=this.bed,r=t.p,s=t.time;if(!e||!i||!this.buffer)return;if(!U0(r)){if(this.plantTick>=0){for(let l of this.plantVoices)l.gain.gain.setTargetAtTime(0,e.currentTime,.16);this.plantTick=-1}return}if(this.plantTick<=s&&s-this.plantTick<.044)return;if(this.plantTick=s,!this.plantVoices.length)for(let l of[89,179,234,3150,945]){let h=e.createGain(),f=e.createStereoPanner();if(h.gain.value=0,h.connect(f).connect(i),l<200){let u=e.createOscillator();u.type=l<100?"triangle":"sine",u.frequency.value=l,u.connect(h),u.start()}else{let u=e.createBufferSource(),p=e.createBiquadFilter();u.buffer=this.buffer,u.loop=!0,p.type="bandpass",p.frequency.value=l,p.Q.value=.74,u.connect(p).connect(h),u.start(0,l%2)}this.plantVoices.push({gain:h,pan:f})}let o=(l,h,f,u)=>{let p=h-r.x,x=f-r.z,b=Math.hypot(p,x),m=this.plantVoices[l];m.pan.pan.setTargetAtTime(.86*(p*Math.cos(r.yaw)+x*Math.sin(r.yaw))/(b+.18),e.currentTime,.08),m.gain.gain.setTargetAtTime(u/(1+.115*b*b),e.currentTime,.075)},a=Math.sin(s*9.62);o(0,-16.98,4.1,.122+.021*a),o(1,-16.98,4.1,.041-.013*a),o(2,-20.78,.64,.43+.069*a);let c=s%7.6;o(3,-22.1,3.31,.026+(c<1.16?.27*Math.sin(c*2.7)*Math.exp(-c*1.8):0)),o(4,Math.max(-13.8,Math.min(-6,r.x)),2.25,.172+.033*Math.sin(s*3.7))}note(t,e,i,r,s="sine",o=0,a=0){let c=this.ctx;if(!c||!this.master||this.muted)return;let l=c.currentTime+o,h=c.createGain(),f=c.createStereoPanner();if(f.pan.value=Math.max(-1,Math.min(1,a)),h.connect(f).connect(this.master),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(r,l+.008),h.gain.exponentialRampToValueAtTime(1e-4,l+i),s==="noise"){let u=c.createBufferSource(),p=c.createBiquadFilter();u.buffer=this.buffer,p.type="bandpass",p.frequency.setValueAtTime(t,l),p.frequency.exponentialRampToValueAtTime(e,l+i),u.connect(p).connect(h),u.start(l,Math.random()),u.stop(l+i+.01)}else{let u=c.createOscillator();u.type=s,u.frequency.setValueAtTime(t,l),u.frequency.exponentialRampToValueAtTime(e,l+i),u.connect(h),u.start(l),u.stop(l+i+.01)}}click(){this.note(810,490,.068,.064,"triangle")}play(t,e){let i=e.p,r=t.x-i.x,s=t.z-i.z,o=Math.hypot(r,s),a=(r*Math.cos(i.yaw)+s*Math.sin(i.yaw))/(o+.01);switch(t.kind){case"swing":this.note(350,1840,.2,.21,"noise",.018,-.19),this.note(620,145,.17,.24,"noise",.064,.15);break;case"strike":case"finish":this.note(158,37,.21,.57,"sine",0,a),this.note(1500,185,.145,.59,"noise",0,a),this.note(454,122,.122,.25,"triangle",.014,a),t.kind==="finish"&&this.note(240,44,.37,.17,"triangle",.024,a);break;case"rung":this.note(317,173,.119,.14,"triangle"),this.note(1385,511,.081,.115,"noise");break;case"key":for(let c=0;c<3;c++)this.note(520*2**(c/3),530*2**(c/3),.26,.136,"sine",c*.075);break;case"motor":this.note(110,46,.59,.28,"triangle"),this.note(840,145,.55,.21,"noise"),this.note(46,72,2.12,.29,"triangle",.53),this.note(190,92,2.18,.12,"noise",.52),this.note(95,43,.31,.24,"sine",2.61);break;case"unlock":this.note(147,61,.3,.32,"triangle"),this.note(360,2110,.5,.235,"noise"),this.note(650,1200,.23,.145,"sine",.32);break;case"climb":this.note(840,212,.21,.18,"noise",0,-.24),this.note(590,78,.21,.24,"noise",.087,.31);break;case"scramble":this.note(119,71,.47,.13,"sawtooth",0,a),this.note(360,114,.38,.2,"noise",.06,a);break;case"land":this.note(137,42,.19,.21),this.note(993,198,.15,.23,"noise"),(e.standing()?.host.kind==="car"||e.standing()?.host.kind==="truck")&&this.note(214,129,.31,.09,"triangle");break;case"shot":this.note(182,37,.25,.4),this.note(2160,140,.21,.54,"noise"),this.note(1180,112,.144,.13,"triangle"),this.note(610,62,.46,.12,"noise",.077,-.42);break;case"hit":case"kill":this.note(520,66,.18,.45,"noise",.02,a),this.note(1720,1040,.1,.075,"triangle",.021),t.kind==="kill"&&this.note(360,56,.41,.19,"triangle",.02);break;case"hurt":this.note(220,35,.54,.41,"triangle"),this.note(1320,120,.42,.49,"noise",0,a);break;case"growl":{let c=.29/(1+o*.055);this.note(253,56,.85,c*2.6,"noise",0,a),this.note(91+Math.random()*46,44,.74,c*.41,"sawtooth",.02,a),this.note(288,59,.61,c*.67,"triangle",.07,a);break}case"step":this.note(150,44,.16,.14),this.note(1270,108,.22,.23,"noise");break;case"wave":this.note(147,130,1.05,.107,"sawtooth"),this.note(138,122,1.06,.13,"triangle",.018);break;case"reload":this.note(1980,170,.27,.25,"noise"),this.note(134,834,1.3,.091,"triangle");break;case"ready":this.note(2080,620,.14,.29,"noise"),this.note(960,975,.21,.084);break;case"clear":for(let[c,l]of[196,293.66,392,466.16].entries())this.note(l,l,1.1,.13,"triangle",c*.13);break}}};var di=n=>document.getElementById(n),w0=class{constructor(t,e){K(this,"keys",new Set);K(this,"clicks",new Set);K(this,"touch",Da);K(this,"stickX",0);K(this,"stickY",0);K(this,"jump",!1);K(this,"reload",!1);K(this,"single",!1);K(this,"melee",!1);K(this,"duck",!1);K(this,"aim",!1);K(this,"locked",!1);K(this,"firstMotion",!1);K(this,"hooks");K(this,"canvas");this.canvas=t,this.hooks=e,document.body.classList.toggle("touch",this.touch);let{active:i,pause:r,summon:s}=e;document.addEventListener("contextmenu",g=>{i()&&g.preventDefault()}),window.addEventListener("blur",()=>{i()&&r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&i()&&r()}),document.addEventListener("pointerlockchange",()=>{let g=this.locked;this.locked=document.pointerLockElement===t,this.firstMotion=this.locked,this.locked&&!i()&&document.exitPointerLock(),g&&!this.locked&&i()&&r()}),window.addEventListener("keydown",g=>{!i()||g.ctrlKey||g.altKey||g.metaKey||(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(g.code)&&g.preventDefault(),this.keys.add(g.code),!g.repeat&&((g.code==="Escape"||g.code==="KeyP")&&r(),g.code==="KeyF"&&s(),g.code==="Space"&&(this.jump=!0),g.code==="KeyR"&&(this.reload=!0),g.code==="KeyX"&&(this.single=!0),(g.code==="KeyV"||g.code==="KeyE")&&(this.melee=!0)))}),window.addEventListener("keyup",g=>this.keys.delete(g.code)),document.addEventListener("mousemove",g=>{!i()||!this.locked||!g.movementX&&!g.movementY||this.firstMotion&&(this.firstMotion=!1,Math.hypot(g.movementX,g.movementY)>48)||this.look(g.movementX,g.movementY)});let o=new Map;function a(g,w){o.set(g.pointerId,{x:g.clientX,y:g.clientY,start:performance.now(),moved:0}),w.setPointerCapture(g.pointerId)}let c=g=>{if(!i()||this.locked)return;let w=o.get(g.pointerId);if(!w)return;let S=g.clientX-w.x,T=g.clientY-w.y;w.moved+=Math.hypot(S,T),w.x=g.clientX,w.y=g.clientY,this.look(S,T,g.pointerType!=="mouse")};t.addEventListener("pointerdown",g=>{i()&&(g.preventDefault(),g.pointerType==="mouse"&&(g.button===2&&this.clicks.add(2),g.button===1&&(this.melee=!0,this.clicks.add(1)),g.button===0&&this.locked&&(this.clicks.add(0),this.single=!0)),this.locked||a(g,t))}),t.addEventListener("pointermove",c),t.addEventListener("pointerup",g=>{let w=o.get(g.pointerId);i()&&!this.locked&&g.button===0&&w&&w.moved<6&&performance.now()-w.start<500&&(this.single=!0)}),document.addEventListener("mousedown",g=>{this.locked&&i()&&(this.clicks.add(g.button),g.button===0&&(this.single=!0),g.button===1&&(this.melee=!0))}),document.addEventListener("mouseup",g=>this.clicks.delete(g.button));let l=di("stick"),h=l.querySelector("i"),f=-1,u=-1,p=-1,x=g=>{if(g.pointerId!==f||!i())return;let w=l.getBoundingClientRect(),S=w.width*.38,T=(g.clientX-w.x-w.width*.5)/S,_=(g.clientY-w.y-w.height*.5)/S,v=Math.max(1,Math.hypot(T,_));this.stickX=T/v,this.stickY=_/v,h.style.transform="translate("+this.stickX*S+"px,"+this.stickY*S+"px)"};l.onpointerdown=g=>{i()&&(f=g.pointerId,a(g,l),x(g))},l.onpointermove=x;let b=di("fire");b.onpointerdown=g=>{i()&&(u=g.pointerId,a(g,b),this.clicks.add(5),this.single=!0)},b.onpointermove=c;let m=di("meleeBtn");m.onpointerdown=g=>{i()&&(p=g.pointerId,a(g,m),this.melee=!0,this.clicks.add(6))},m.onpointermove=c;let d=g=>{g.pointerId===p&&(this.clicks.delete(6),p=-1),o.delete(g.pointerId),g.pointerType==="mouse"&&this.clicks.delete(g.button),g.pointerId===f&&(this.stickX=this.stickY=0,h.style.transform="",f=-1),g.pointerId===u&&(this.clicks.delete(5),u=-1)};m.addEventListener("lostpointercapture",d),window.addEventListener("pointercancel",d),window.addEventListener("pointerup",d),di("jumpBtn").onpointerdown=()=>{this.jump=!0,this.duck=!1,di("duckBtn").classList.remove("active")},di("reloadBtn").onpointerdown=()=>this.reload=!0,di("aimBtn").onpointerdown=()=>di("aimBtn").classList.toggle("active",this.aim=!this.aim),di("duckBtn").onpointerdown=()=>di("duckBtn").classList.toggle("active",this.duck=!this.duck)}look(t,e,i=!1){let r=this.hooks.game().p,s=(i?2.7/Math.max(innerHeight,390):.0023)*this.hooks.sens()*(1-r.aim*.46);r.yaw+=t*s,r.pitch=$e(r.pitch-e*s,-1.38,1.38)}capture(){if(!(this.touch||this.locked||!this.canvas.requestPointerLock))try{this.canvas.requestPointerLock()?.catch(()=>{})}catch{}}release(){document.pointerLockElement&&document.exitPointerLock(),this.keys.clear(),this.clicks.clear(),this.stickX=this.stickY=0,this.melee=this.jump=this.reload=this.single=this.aim=this.duck=!1,di("duckBtn").classList.remove("active"),di("aimBtn").classList.remove("active"),di("stick").querySelector("i").style.transform=""}read(t){let e=r=>+this.keys.has(r),i=Md();return i.forward=e("KeyW")-e("KeyS")-this.stickY,i.side=e("KeyD")-e("KeyA")+this.stickX,i.sprint=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||Math.hypot(this.stickX,this.stickY)>.88,i.jump=this.jump,i.reload=this.reload,i.duck=this.duck||this.keys.has("KeyC"),i.aim=this.aim||this.clicks.has(2)||this.keys.has("KeyZ"),i.melee=this.melee||this.keys.has("KeyV")||this.keys.has("KeyE")||this.clicks.has(1)||this.clicks.has(6),i.fire=this.single||this.clicks.has(0)||this.clicks.has(5)||this.keys.has("KeyX"),this.melee=this.jump=this.reload=this.single=!1,this.look((e("ArrowRight")-e("ArrowLeft"))*t*990,(e("ArrowDown")-e("ArrowUp"))*t*640),i}};var T0=class{constructor(t){K(this,"geometry",new He);K(this,"lines");K(this,"points",new zn(new Float32Array(384),3).setUsage(Ku));K(this,"ttl",0);this.geometry.setAttribute("position",this.points),this.lines=new Xs(this.geometry,new Yo({transparent:!0,depthWrite:!1,blending:Zs})),this.lines.visible=!1,this.lines.frustumCulled=!1,this.lines.renderOrder=9,t.add(this.lines)}fire(t,e,i){e.updateMatrixWorld();let r=new O((1-i)*.1,-.142,-.95).applyMatrix4(e.matrixWorld),s=new O(t.x,t.y,t.z);this.lines.material.color.set(t.kind==="kill"?16759907:6747391);let o=0,a=l=>this.points.setXYZ(o++,l.x,l.y,l.z),c=l=>(Math.random()-.5)*l;for(let l=0;l<2;l++){let h=r;for(let f=1;f<=13;f++){let u=r.clone().lerp(s,f/13);f!==13&&u.add(new O(c(.09),c(.09),c(.09))),a(h),a(u),h=u}}for(let l=0;l<22;l++)a(s),a(s.clone().add(new O(c(.7),c(.65),c(.65))));this.points.needsUpdate=!0,this.ttl=.099}update(t){this.ttl-=t,this.lines.visible=this.ttl>0,this.lines.material.opacity=this.ttl*10,this.ttl>.05?this.geometry.setDrawRange(0,96):this.geometry.setDrawRange(52,44)}};var Ct=n=>document.getElementById(n),ze=n=>document.querySelector(n),Rn=(n,t)=>{Ct(n).textContent!==t&&(Ct(n).textContent=t)},ha=n=>String(n).padStart(2,"0"),Df=(n,t,e)=>{Ct(n).title=e,Ct(n).setAttribute("aria-label",e),ze("#"+n+" use").setAttribute("href","#"+t)},E0=ze("#view");async function f_(){let n=new S0,t=new Wc(ze("#song"),n);await ji("Starting the 3D view",14),E0.addEventListener("webglcontextlost",H=>{H.preventDefault();let q=document.querySelector("dialog[open]");q&&q.close(),document.exitPointerLock?.(),t?.stop(),Fi.fail("Graphics interrupted","The browser stopped the 3D view. Restart with low graphics to reduce memory use.")});let e=E0.getContext("webgl2",{alpha:!1,antialias:!Ls,powerPreference:Ls?"default":"high-performance"});if(!e){Fi.fail("WebGL 2 unavailable","This view can\u2019t start 3D graphics. Open the private link directly in Safari or try a desktop browser with hardware acceleration.");return}Sm(ze("#title"),Ls);let i=new M0(E0,e,Ls);await i.prepare(),await ji("Preparing the infected",78);let r=new n0(i.world,i.material),s=new i0(i.material),o=new T0(i.world),a=new Co(!0);for(let[H,q]of[[.08,11.05],[-1.83,3],[1,-2],[-4.5,-4],[2.4,-9]]){let ut=a.add(H,q);ut.yaw=Math.atan2(-.7-H,14.6-q),ut.walk=2*ut.id}let c=new Co,l="home",h=()=>l==="play",f=0,u=0,p=0,x=0,b=0,m=0,d=!0,g=ze("#dialog"),w=ze("#blockMap"),S=-1;function T(){return Xt(c.p)||![0,3,7].includes(Ki(c.p))}let _={quality:Ls?0:1,sens:100,vol:65,music:62,rain:!0,bob:!0,meter:!1,muted:!1},v={..._},M=Da?"DeadCurrent:touch:1":"DeadCurrent:settings:1";try{Object.assign(v,JSON.parse(localStorage.getItem(M)||"{}"))}catch{}Q0&&(v.quality=0,v.rain=!1);let y=new w0(E0,{active:h,game:()=>c,pause:()=>F(),summon:()=>B(),sens:()=>v.sens/100});function E(){v.quality=Number.isFinite(v.quality)?$e(Math.round(v.quality),0,2):_.quality,i.quality!==v.quality&&(i.quality=v.quality,i.resize()),n.muted=v.muted,n.volume=v.vol/100,t.mix(v.music/100),n.levels(h(),v.rain,T());let H=v.vol===0||v.muted;Df("mute",H?"muted":"speaker",H?"Enable sound":"Mute sound");for(let q of["quality","sens","vol","music"])ze("#"+q).value=String(v[q]);for(let q of["rain","bob","meter"])ze("#"+q).checked=v[q];Ct("fps").hidden=!v.meter;try{localStorage.setItem(M,JSON.stringify(v))}catch{}d=!0}for(let H of["quality","sens","vol","music"]){let q=ze("#"+H);q.oninput=()=>{v[H]=Number(q.value),H==="vol"&&(v.muted=!1),E()},H==="vol"&&(q.onchange=()=>{n.start(),E(),n.click()})}for(let H of["rain","bob","meter"]){let q=ze("#"+H);q.onchange=()=>{v[H]=q.checked,E()}}Ct("defaults").onclick=()=>{Object.assign(v,_),E()},Ct("mute").onclick=()=>{n.start(),v.vol?v.muted=!v.muted:(v.vol=65,v.muted=!1),E(),n.click()},Ct("fullscreen").hidden=!document.fullscreenEnabled,Ct("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ct("fullscreen").hidden=!0}},document.addEventListener("fullscreenchange",()=>{let H=!!document.fullscreenElement;Df("fullscreen",H?"shrink":"expand",H?"Exit full screen":"Full screen")});for(let H of document.querySelectorAll("[data-panel]"))H.onclick=()=>{Ct("options").hidden=H.dataset.panel!=="options",Ct("controls").hidden=H.dataset.panel!=="controls",g.showModal(),g.scrollTop=0};g.onclick=H=>{if(H.target===g){let q=g.getBoundingClientRect();(H.clientX<q.left||H.clientX>q.right||H.clientY<q.top||H.clientY>q.bottom)&&g.close()}},Ct("closeDialog").onclick=()=>g.close(),document.addEventListener("click",H=>{H.target.closest("button")&&!h()&&(n.start(),n.levels(!1,v.rain),n.click())});function A(){let H=l==="home",q=h();if(Ct("home").hidden=!H,Ct("intermission").hidden=H||q,Ct("overlay").hidden=q,Ct("hud").hidden=!q,Ct("pauseBtn").hidden=!q,Ct("mapBtn").hidden=!q,Ct("summon").hidden=c.mode!=="field",Ct("damage").style.opacity="0",q||y.release(),!q&&!H){let ut=c.mode==="field",Pt=c.state==="won",Lt=c.state==="lost";Rn("runName",ut?"Field Test":"The Blackout"),Rn("endTitle",Pt?"Survived":Lt?"Overrun":"Paused"),Rn("results",(ut?"":"Wave "+ha(c.wave)+"  /  ")+c.kills+" down  /  "+Math.floor(c.time/60)+":"+ha(Math.floor(c.time%60))),ze("#continue span").textContent=Pt?"Go endless":Lt?"Try again":"Resume",Ct("again").hidden=Lt,ze("#again span").textContent=ut?"Reset test":"Restart run"}(H||l==="end")&&t.stop(),t.setActive(q),n.levels(q,v.rain,T()),f=performance.now(),u=0,d=!0,document.activeElement?.blur()}function P(H=!1){t.stop(),c=new Co(H),o.ttl=0,D()}function D(){l="play",n.start(),A(),n.click(),y.capture()}function F(){h()&&(l="paused",A())}function B(){h()&&c.mode==="field"&&c.summon()}let N=!1;function G(){w.open&&(w.close(),N&&l==="paused"&&!document.hidden&&D())}function U(){if(g.open||w.open||!Ct("boot").hidden)return;N=h(),N&&F();let H=l==="home"?0:Xt(c.p)?c.p.x<10?-1:6:Ki(c.p),q=c.mode==="field"&&l==="paused",ut=q?gt=>{c.relocate(gt)&&(N=!0,o.ttl=0,G())}:void 0,Pt=ze("#floorPlan"),Lt=l==="home"?Ln[0]:c.p,L=l==="home"?"search":c.task,fe=Array.from(document.querySelectorAll("#floors button"));function kt(gt){for(let[oe,vt]of fe.entries())vt.setAttribute("aria-pressed",String(gt===oe));Pt.setAttribute("aria-label",Ed[gt]),Ad(Pt,Lt,H,ut,L,l!=="home"&&c.freight.linked,l!=="home"&&c.freight.sewerOpen,gt),Ct("routeCaption").hidden=L==="search"||gt!==1,Pt.style.cursor=ut&&gt<=1?"pointer":"default"}fe.forEach((gt,oe)=>{gt.onclick=()=>kt(oe)}),kt(il(Lt)),ze("#routeCaption b").textContent=L==="open"?"Truck 04 open":"Truck 04 \xB7 rear";let Mt=Ct("destinations");Mt.replaceChildren(),Ln.forEach(({name:gt,color:oe},vt)=>{let Vt=document.createElement(q?"button":"div"),ve=document.createElement("b");ve.textContent=String(vt+1),ve.style.backgroundColor=oe,Vt.classList.toggle("here",vt===H),Vt.append(ve,document.createTextNode(gt)),ut&&(Vt.setAttribute("aria-label","Travel to "+gt),Vt.onclick=()=>ut(vt)),Mt.append(Vt)}),Rn("where",l==="home"?"Start on Mercer Street":Jc(c.p)??Ln[H].name),Ct("drills").hidden=!q,Ct("sewerTest").onclick=()=>{!q||!c.relocate(4)||(Object.assign(c.p,{x:-20.12,z:10.97,y:-4.6,yaw:0,pitch:.12}),N=!0,o.ttl=0,G())},Ct("cellarTest").onclick=()=>{!q||!c.relocate(3)||(Object.assign(c.p,{x:-24.55,z:-16,yaw:Math.PI/2,pitch:-.315}),N=!0,o.ttl=0,G())},Ct("liftTest").onclick=()=>{!q||!c.relocate(4)||(Object.assign(c.p,{x:-23.45,z:16,yaw:-Math.PI/2,pitch:.09}),N=!0,o.ttl=0,G())},Ct("truckTest").hidden=L!=="carrying",Ct("truckTest").onclick=()=>{!q||!c.truckTest()||(N=!0,o.ttl=0,G())},Ct("mapHelp").hidden=q,Ct("practice").onclick=()=>{!q||!c.practice()||(N=!0,o.ttl=0,G())},Rn("mapHelp",q?"Choose a location to travel and reset targets.":l==="home"?"Use Field Test to jump between locations.":"The orange arrow shows your position and heading."),ze("#mapReturn span").textContent=N?"Resume":"Back",w.showModal(),w.scrollTop=0}Ct("mapReturn").onclick=G,w.oncancel=H=>{H.preventDefault(),G()},Ct("mapBtn").onclick=Ct("mapLink").onclick=U,window.addEventListener("keydown",H=>{H.code!=="KeyM"||H.repeat||H.metaKey||H.altKey||H.ctrlKey||(H.preventDefault(),w.open?G():U())}),Ct("pauseBtn").onclick=F,Ct("start").onclick=()=>P(),Ct("field").onclick=()=>P(!0),Ct("summon").onclick=B;let et=Ct("freight");function lt(){!h()||!c.useFreight()||(et.blur(),et.hidden=!0)}et.onclick=lt,window.addEventListener("keydown",H=>{H.code==="KeyG"&&!H.repeat&&!H.metaKey&&!H.ctrlKey&&!H.altKey&&lt()});let dt=Ct("jukebox");function Yt(){!h()||!q0(c.p)||(n.click(),t.toggle(),dt.blur())}dt.onclick=Yt,window.addEventListener("keydown",H=>{H.code==="KeyJ"&&!H.repeat&&!H.metaKey&&!H.ctrlKey&&!H.altKey&&Yt()}),Ct("again").onclick=()=>P(c.mode==="field"),Ct("continue").onclick=()=>{if(c.state==="lost")return P();c.state==="won"&&(c.endless=!0,c.nextWave()),D()},Ct("mainMenu").onclick=()=>{l="home",o.ttl=0,A()};let qt=ze("#direction").getContext("2d"),ge="";function le(){let H=c,q=H.p,ut=H.mode==="field";Rn("wave",ut?"Field test":"Wave "+ha(H.wave)),Rn("left",H.remaining+" infected");let Pt=Xt(q)?6:Ki(q);Pt!==S&&(S=Pt,n.levels(!0,v.rain,T())),Rn("area",Jc(q)??Ln[S].name),Rn("capacity","/ "+H.capacity),Ct("job").hidden=H.task==="search";let Lt=H.task==="carrying"?"Key \xB7 Truck 04 rear":"Truck 04 open";ze("#job span").textContent!==Lt&&(ze("#job span").textContent=Lt),Ct("job").classList.toggle("done",H.task==="open");let L=H.climbTarget(),fe=H.standing(),kt=Ct("actionCue"),Mt="",gt=y.touch?"Tap":"Space";q.climb?.ride?Mt=q.climb.ride.up?"Going up":"Going down":q.climb?Mt="Climbing":L?.ride?Mt=(y.touch?"Ladder":gt+" / Ladder")+(L.ride.up?" up":" down"):L?Mt=(y.touch?"\u2191":"Space")+"  /  Climb "+L.surface.label:L0(q)?Mt="Auditorium locked":H.freight.hint(q)?Mt=H.freight.hint(q):H.notice>0?Mt=H.objective:H.atTruck&&H.task==="search"?Mt="Locked \xB7 Dispatch key required":H.task==="search"&&q.y>=Tt&&Ji(q)?.side===-1?Mt="Collect the key":ut&&fe&&!Jc(q)&&(Mt=fe.label),kt.hidden=!Mt||!!q.reload||!!q.swing,Mt&&ze("#actionCue span").textContent!==Mt&&(ze("#actionCue span").textContent=Mt);let oe=L?.ride?L.ride.up?"Ladder up":"Ladder down":L?"Climb":"Jump";ge!==oe&&(ge=oe,Df("jumpBtn",L?.ride?"ladder":L?"climb":"jump",oe),Ct("jumpBtn").classList.toggle("available",!!L),Ct("jumpBtn").classList.toggle("down",L?.ride?.up===!1));let vt=L0(q)||Gc(q)||H.freight.hint(q)?"serviceKey":L?.ride||q.climb?.ride?"ladder":L||q.climb||!H.notice&&!H.atTruck&&!Ji(q)?"climb":"serviceKey",Vt=ze("#actionCue use");Vt.getAttribute("href")!=="#"+vt&&Vt.setAttribute("href","#"+vt),Ct("meleeBtn").classList.toggle("striking",q.swing>.15),Ct("meleeBtn").classList.toggle("contact",q.impact>0),Rn("hp",String(q.hp)),Rn("charge",ha(q.charge)),ze("#health div").style.width=q.hp+"%",ze("#health div").style.background=q.hp<=40?"var(--ember)":"var(--paper)",Ct("charge").style.color=q.charge<6?"var(--ember)":"var(--paper)",Ct("damage").style.opacity=String(Math.max(q.hurt*1.74,q.hp<=20?.28:0)),Ct("reticle").style.opacity=String(1-q.aim),Ct("reticle").style.transform="translate(-50%,-50%) scale("+(1+q.kick*.6+.17*q.moving)+")",Ct("hitmark").style.opacity=String(q.hit*9),Ct("hitmark").style.color=q.impact>0?"#ffbd75":q.critical?"#ff7034":"white",Ct("loadingCell").hidden=q.reload===0||!!q.swing||!!q.climb,ze("#loadingCell i").style.width=(1-q.reload/Va)*100+"%",Rn("callout",H.delay>0?(H.wave===1?"Survive "+ru+" waves":"Wave "+ha(H.wave-1)+" clear")+"  \xB7  "+Math.ceil(H.delay):"");let ve="";H.time<7&&(y.touch?ve=H.time>3.65?"\u2191  Jump or climb  /  Fist  Melee":"Left stick to move  /  Drag to look":y.locked?ve=ut?"F  Spawn   /   V  Melee   /   M  Map":"WASD  Move   /   Click  Fire   /   V  Melee   /   M  Map":ve="Drag to look  /  X  Fire  /  V  Melee  /  P  Pause");let ne=H.freight.action(q);if(et.hidden=!ne,ne==="Unlock sewer"&&(kt.hidden=!0),ne){let C=ne.startsWith("Climb")?"#ladder":ne==="Unlock sewer"?"#lockGate":"#liftGate",W=et.querySelector("use");W.getAttribute("href")!==C&&W.setAttribute("href",C),Rn("freightAction",ne),Rn("freightLabel",ne==="Unlock sewer"?"Pump room  \xB7  Both doors":ne==="Climb up"?"Mercer Street":ne==="Climb down"?"Sewer  \xB7  Pump room":ne==="Open hatch"?"Rialto  \xB7  Receiving":ne==="Unlock tunnel"?"B1  \u21C4  P2  \xB7  Both gates":ne==="Unlock shutter"?"Freight 01  \xB7  Manual release":ne.startsWith("Ride")?"Walk out to "+(Xt(q)?"B1":"Service Alley"):"Freight 01  \xB7  "+(Xt(q)?"B1":"Service Alley"))}let I=q0(q);if(dt.hidden=!I,I){Rn("jukeAction",t.action);let C=Math.floor(t.time),W=Math.floor(C/60)+":"+ha(C%60);Rn("jukeTitle",t.failed?"Audio unavailable":t.engaged?t.muted?"Muted":t.playing?"tronnald  \xB7  "+W:"Loading record\u2026":"Stratospheric Dogfight"),dt.classList.toggle("spinning",t.playing),Ct("jukeTime").style.transform="scaleX("+(t.duration?t.time/t.duration:0)+")"}Ct("help").hidden=!ve||I||!!ne||!!H.freight.hint(q),Rn("help",ve),qt.clearRect(0,0,360,360);for(let C of H.mobs)if(C.hp>0){if(Xt(C)!==Xt(q)&&Math.abs(C.y-q.y)>2.2)continue;let W=C.x-q.x,tt=C.z-q.z,rt=Math.hypot(W,tt),$=Math.atan2(W,-tt)-q.yaw;if(Math.cos($)>.76&&rt>2)continue;qt.save(),qt.translate(180,180),qt.rotate($),qt.fillStyle=rt<3?"#ff4917":rt<9?"#ff8242":"#f4e7c8",qt.globalAlpha=$e(1.1-rt*.035,.42,.97),qt.beginPath(),qt.moveTo(0,-169),qt.lineTo(-10,-150),qt.lineTo(0,-155),qt.lineTo(10,-150),qt.closePath(),qt.shadowColor="black",qt.shadowBlur=5,qt.fill(),qt.restore()}}function Q(H){let q=i.material.uniforms,ut=i.w/i.h;if(i.street.syncItems(l==="home"?a:c),i.street.syncCellar(l==="home"?a.freight:c.freight,l==="home"?0:c.time),i.street.syncFreight(l==="home"?a.freight:c.freight),i.street.syncRecord(t.playing,t.time,t.pulse()),l==="home"){let Pt=ut<1?.216-ut*.45:-.06;i.view(-.7,1.26,14.6,Pt+.008*Math.sin(p*.23),ut<1?.134:.078,0,ut<1?72:60);for(let Lt of a.mobs)Lt.walk=Lt.id*2+Math.sin(p*1.84+Lt.id)*.24;r.update(a.mobs,p+1.5),q.flash.value=0,o.update(0),i.draw(p+.43,v.rain)}else{let Pt=c,Lt=Pt.p,L=v.bob?Lt.moving*(1-Lt.aim):0;r.update(Pt.mobs,Pt.time);let fe=(ut<1?77:65)-Lt.aim*20;i.view(Lt.x,Lt.y+Lt.eye+(Pt.freight.ladder?-.15*Lt.y/4.6:an(Lt.x,Lt.y))+Math.sin(2*Lt.bob)*.021*L-(v.bob?Lt.land*.052:0),Lt.z,Lt.yaw,Lt.pitch,.008*L*Math.cos(Lt.bob)+(v.bob?Lt.impact*.096:0),fe),q.pulse.value.set(Lt.x+Math.sin(Lt.yaw),Lt.y+Lt.eye+an(Lt.x,Lt.y)-.1,Lt.z-Math.cos(Lt.yaw)),q.flash.value=Lt.flash/.075,o.update(H);for(let kt of Pt.effects)n.play(kt,Pt),["hit","kill","impact"].includes(kt.kind)&&o.fire(kt,i.camera,Lt.aim);Pt.effects.length=0,i.draw(Pt.time,v.rain),Pt.freight.ladder||s.draw(i.renderer,Pt,ut),h()&&(n.machinery(Pt),le())}}function it(H){if(Fi.stopped()||(requestAnimationFrame(it),document.hidden)||!h()&&!d&&(l!=="home"||g.open||w.open||H-x<1e3/(Ls?15:24)))return;let q=$e((H-f)/1e3,0,.12);if(f=H,x=H,d=!1,h()){for(u+=q;u>=Ba;)c.tick(y.read(Ba)),u-=Ba;c.state!=="running"&&(l="end",A())}else l==="home"&&(p+=q);Q(q),m++,H-b>700&&(Rn("fps",Math.round(m*1e3/(H-b))+" FPS"),m=0,b=H)}if(window.addEventListener("resize",()=>{i.resize(),d=!0}),E(),A(),await ji("Lighting Mercer Street",92),Q(0),e.isContextLost())throw new Error("Lost graphics context at startup");Fi.ready(),b=f=performance.now(),requestAnimationFrame(it)}f_().catch(n=>{console.error(n),Fi.fail("Startup interrupted","Use low graphics to restart. If the error returns, open the private game link in a standalone browser.")});})();
