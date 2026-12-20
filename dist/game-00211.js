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
"use strict";(()=>{var Dm=Object.defineProperty;var Um=(n,t,e)=>t in n?Dm(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var J=(n,t,e)=>Um(n,typeof t!="symbol"?t+"":t,e);var Yr={x:-14.25,z:-12.52},Ti=-18.24,hi=-10.55,Ei=-15.85,Ai=-12.65,gc=[{x1:Ei,x2:Ai,start:-13.9,end:-17.05,low:0,high:2.03,n:11},...[[Ti,Ei],[Ai,hi]].map(([n,t])=>({x1:n,x2:t,start:-17.05,end:-13.9,low:2.03,high:4.06,n:11})),{x1:Ti,x2:-16.05,start:-11.75,end:-6.95,low:4.06,high:7.5,n:19}],Yo=gc.flatMap(n=>Array.from({length:n.n},(t,e)=>({x:(n.x1+n.x2)/2,z:n.start+(e+.5)*(n.end-n.start)/n.n,w:n.x2-n.x1,d:Math.abs(n.end-n.start)/n.n,h:n.low+(e+1)*(n.high-n.low)/n.n,bottom:n.low})));function Un(n,t,e,i,r,s){return{x:(n+t)/2,z:(e+i)/2,w:t-n,d:i-e,bottom:r,h:s}}var ru=[Un(Ti,hi,-18.94,-17.05,0,2.03),Un(Ti,hi,-13.9,-5.18,4.06-.26,4.06),Un(-16.05,hi,-11.75,-5.18,7.5-.24,7.5),Un(Ti,-16.05,-6.95,-5.18,7.5-.24,7.5)],xc=[...Yo,...ru,...[[-18.55,Ti],[hi,-10]].flatMap(([n,t])=>[Un(n,t,-19,-13.9,0,11),Un(n,t,-13.9,-5,3.29,11)]),Un(Ti,Ei,-13.9-.13,-13.9,0,2.03),Un(Ai,hi,-13.9-.13,-13.9,0,2.03),Un(Ti,hi,-19.1,-18.91,0,11),Un(Ti,hi,-5.18,-5,0,11),Un(-16.05,hi,-12,-11.75,7.5,11),Un(-12.4,hi,-10.85,-5.18,4.06,4.06+1.22),Un(Ei,Ai,-13.9-.08,-13.9,4.06,4.06+1),...Yo.filter(n=>n.bottom===2.03).map(n=>Un(n.x<-14.25?Ei-.06:Ai-.06,n.x<-14.25?Ei+.06:Ai+.06,n.z-n.d/2,n.z+n.d/2,0,n.h)),Un(-16.12,-16,-11.75,-6.95,4.06,7.5)];function nn(n){return n.y===void 0||n.x<Ti||n.x>hi||n.z<-18.94||n.z>-5.18||n.y<0?0:n.z<-17.05?2:n.z<-13.9?n.x<Ei?3:n.x>Ai?4:1:n.y<2.6?0:n.x<-16.05&&n.z>=-11.75?n.z<-6.95?6:7:n.y>=6.65?7:5}function ou(n){let t=nn(n);return t===7?"Rialto \xB7 Auditorium doors":t===6?"Rialto \xB7 Balcony stairs":t===5?"Rialto \xB7 Concessions":t?"Rialto \xB7 Grand staircase":void 0}var au=n=>nn(n)===7&&n.z<-10.1&&Math.abs(n.x+13.32)<2.15,xf={x:-14.25,z:-12,w:8.5,d:14,h:7.5,kind:"rialto"};function yf(n,t){if(n===7)return 7.5;if(n===5)return 4.06;if(n===2)return 2.03;if(!n)return 0;let e=gc[n===1?0:n===6?3:1];return e.low+(t-e.start)*(e.high-e.low)/(e.end-e.start)}function _f(n){let t=nn(n);if(t)return{...xf,host:xf,h:yf(t,n.z),label:ou(n)}}function bf(n,t,e,i){if(n<Ti+e||n>hi-e||t<-18.91+e||t>-5.18-e)return!1;let r=n>Ei&&n<Ai;return t>-17.05-e&&t<-13.9+e&&(Math.abs(n-Ei)<e+.075||Math.abs(n-Ai)<e+.075)?!1:i===1||!i?t<=-17.05||r:t<-13.9?i!==5||!r:i===2||i===3||i===4?!r:t<-13.9+e+.07&&r?!1:i===7?n<-16.05-e-.06||n>-16.05+e+.06&&t>=-11.75+e+.1||t>=-6.95+e+.06:i===6?n<-16.05-e-.06||t<-11.75-e:t>=-11.75-e&&n<-16.05+e+.06&&n>=-16.05-e-.06?!1:t>=-11.75&&n<-16.05?i===5&&t<-6.95:!(n>-12.4-e&&t>-10.85-e)}function vf(n,t,e,i){let r=nn(n);if(!r&&(n.y<0||n.z<-13.9||n.z>=-13.9+i+.11||n.x<=Ei+i+.075||n.x>=Ai-i-.075||n.z>=-13.9+i&&(n.z+e>=-13.9+i||n.x+t<=Ei+i+.075||n.x+t>=Ai-i-.075)))return!1;if(bf(n.x+t,n.z,i,r)&&(n.x+=t),bf(n.x,n.z+e,i,r)&&(n.z+=e),r===1&&n.z>=-13.9||r===6&&n.z<-11.75){let o=r===1?1.46:5.68;n.y>o&&(n.y=o,n.vy=Math.min(0,n.vy))}let s=yf(nn(n),n.z);return(n.grounded||n.y<s)&&(n.y=s,n.vy=0,n.grounded=!0),!0}var wi=(n,t)=>({x:n,z:t}),iu=wi(-14.25,-18),qo=wi(-17.1,-5.99),su=wi(-15.22,-6.02),hr=wi(-17.1,-12.79),mc=wi(-14.1,-12.79);function Mf(n,t){let e=nn(n),i=nn(t);if(!e)return iu;if(e===i&&e!==5&&e!==7)return t;let r=i>e,o=e===3||i===3||!(e===4||i===4)&&(i>=6||(i===5?t.x:n.x)<-14.25)?-17.1:-11.65,a=h=>Math.abs(n.x-h.x)<.28;if(e===1)return r?iu:Yr;if(e===2){let h=wi(r?o:iu.x,-18);return a(h)?r?wi(o,-12.84):Yr:h}if(e===3||e===4)return i>=5?wi(e===3?-17.1:-11.65,-12.84):wi(e===3?-17.1:-11.65,-18);if(e===5){if(r&&a(hr))return qo;if(n.z>-11.97&&(i!==5||t.x<-16.1!=n.x<-16.1||t.x>-12.69&&n.z>-11.15))return n.x<-16.1?hr:mc;if(i===5)return t.z>-11.75&&t.x<-16.1&&!a(hr)?hr:t.z>-11.75&&n.x<-16.1&&!a(mc)||t.z>-10.92&&n.x>-12.72?mc:t;let h=r?hr:wi(o,-12.79);return a(h)&&n.z<-12.15?r?qo:wi(o,-18):h}return e===6?r?qo:hr:i===7?n.x<-15.78&&t.z<-6.6||t.x<-15.78&&n.z<-6.6?su:t:n.z<-6.5&&n.x>-16.4?su:a(qo)?hr:qo}var Jt={top:-16.125,end:-6.5,half:1.375,edge:27.5,inside:33,outside:35.75,landing:-2.02},ke={west:10,east:26.9,north:-23.5,south:10.5},xt={lip:-22.5,wall:-18.5,bottom:-16.25,z:-16,half:1.2,count:25},jn={west:-20,east:-9.75,north:-19.5,south:-4.5},Zr=[{x:-18,z:jn.south,dir:-1,label:"Block utilities"},{x:-20.12,z:9,dir:1,label:"Rialto storage"}],Vi=(n,t=0)=>Math.abs(n-xt.z)<=xt.half-t+1e-6,pi=n=>n.x>xt.lip&&n.x<xt.bottom&&Vi(n.z)&&(n.y??0)<0,Xt=n=>n.x>=Jt.edge||(n.y??0)<-1.7||pi(n),lu=n=>Xt(n)&&n.x<=jn.east&&n.z<=jn.south,bc=n=>-4.6*Math.min(1,Math.max(0,(n-xt.lip)/(xt.bottom-xt.lip))),wf={x:-20.34,z:xt.z,w:3.68,d:2.56,h:1.28,kind:"hatch"},Tf={x:-20.5,z:xt.z,w:4,d:2.4,bottom:0,h:.16,kind:"wall"},yc=Array.from({length:xt.count},(n,t)=>{let e=(xt.bottom-xt.lip)/xt.count,i=xt.lip+(t+.5)*e;return{x:i,z:xt.z,w:e,d:2*xt.half,h:bc(i),bottom:-4.6-.21}}),Ko=[{kind:"kernels",x:-19.38,z:-12.59,w:1.18,d:3.4,h:2.93},{kind:"syrup",x:-19.38,z:-8.69,w:1.18,d:3.62,h:2.93},{kind:"candy",x:-16.1,z:-18.88,w:5.9,d:1.17,h:2.93},{kind:"reels",x:-10.39,z:-16.51,w:1.16,d:4.41,h:2.87},{kind:"cameras",x:-10.43,z:-12.31,w:1.24,d:3.04,h:1.95},{kind:"workbench",x:-12.46,z:-5.18,w:3.97,d:1.29,h:1.87},{kind:"toolbox",x:-15.16,z:-5.15,w:1.08,d:.88,h:1.28},{kind:"projector",x:-14.85,z:-10.87,w:2.97,d:1.12,h:2.05},{kind:"cartons",x:-11.03,z:-8.92,w:1.62,d:1.26,h:1.19}],Cs=(n,t=0)=>Math.abs(n-Jt.top)<=Jt.half-t+1e-6,Ef=({x:n,z:t})=>{if(t<=Jt.top+Jt.half)return Jt.landing*Math.max(0,Math.min(1,(n-Jt.edge)/(Jt.inside-Jt.edge)));let e=(t-Jt.top-Jt.half)/(Jt.end-Jt.top-2*Jt.half);return Jt.landing+(-4.6-Jt.landing)*Math.min(1,e)},Gn=n=>Xt(n)?pi(n)?bc(n.x):n.x<Jt.edge?-4.6:Ef(n):0,Af=n=>n.x<xe.front?"Freight lift":lu(n)?pi(n)?"Rialto \xB7 Cellar stairs":"Rialto \xB7 Storage cellar":Xt(n)?n.x<-10?"B1 \xB7 Block utilities":n.x<10?"Service tunnel":n.x>=Jt.edge?"P2 \xB7 Access ramp":"P2 \xB7 Lower garage":void 0,_c=n=>Xt(n)&&n.x>=10&&n.x<12.18&&Math.abs(n.z-Jt.end)<1.32,Kr=[0,1].flatMap(n=>Array.from({length:10},(t,e)=>({x:n?24.06:12.84,z:(e<5?-22:-4.5)+(e%5+.5)*2.7,side:n,n:e+1+n*10}))),Jo=[2,8,14,17].map((n,t)=>({...Kr[n-1],kind:"car",w:4.7,d:2.15,h:1.51,paint:[10303273,8492175,13942151,2643572][t]})),$o=[15.79,21.11].flatMap(n=>[-19.3,-11.2,-1.8,6.3].map(t=>({x:n,z:t,w:.71,d:.71,h:4.38,kind:"column"}))),jo=[[16.1,-15.6,1.58,1.38,1.26],[17.57,-15.39,1.29,1.05,.83],[22.38,-21.89,1.41,1.5,1.62],[12.47,-9.87,1.52,1.44,1.03],[20.53,-3.2,1.42,1.53,1.43],[19.22,3.68,1.45,1.26,1.62],[20.61,3.54,1.21,1.18,.94],[13.67,8.53,1.52,1.35,1.38]].map(([n,t,e,i,r])=>({x:n,z:t,w:e,d:i,h:r,kind:"crate"})),xe={front:-27.5,back:-31.3,z:16,half:1.6},Sf={west:xe.front,east:-10,north:9,south:23},Qo=n=>Xt(n)&&n.x<=Sf.east&&n.z>=Sf.north,pr=(n,t=0)=>Math.abs(n-xe.z)<=xe.half-t+1e-6,ta=[[-24.3,9.69,5.2,1.35,3.27,"rack"],[-15.15,9.69,6.8,1.35,3.27,"rack"],[-23.6,22.35,5.6,1.28,3.13,"switchboard"],[-16.7,22.35,6.4,1.28,3.13,"switchboard"],[-21.75,13.25,.78,.78,4.2,"column"],[-15.75,19.25,.78,.78,4.2,"column"],[-21.15,12.15,1.62,1.35,1.36,"crate"],[-19.66,12.15,1.3,1.3,.86,"crate"],[-23.5,19.67,1.64,1.58,1.27,"crate"],[-15.15,18.07,1.62,1.42,1.48,"crate"],[-12.55,12.68,1.45,1.44,.99,"crate"]].map(([n,t,e,i,r,s])=>({x:+n,z:+t,w:+e,d:+i,h:+r,kind:String(s)})),ea=[...$o,...jo,...Jo,...ta,...Ko];function kt(n,t,e,i,r=-4.6,s=-.25){return{x:(n+t)/2,z:(e+i)/2,w:t-n,d:i-e,h:s,bottom:r,kind:"wall"}}var{edge:dr,top:Vn,end:ui,half:ge,inside:Hn,outside:as}=Jt,Ci=as-Hn,Jr=[{z:Vn+ge,sign:-1,y:Jt.landing},{z:ui-ge,sign:1,y:-4.6}];function hu(n,t=0,e=!1){if(n.x<=Hn)return!0;for(let i of Jr){let r=n.z-i.z;if(r*i.sign<=0)continue;let s=Math.hypot(n.x-Hn,r),o=Ci-t;if(s>o)return e&&(n.x=Hn+(n.x-Hn)*o/s,n.z=i.z+r*o/s),!1}return!0}var na=[kt(9.8,10,-23.7,-8),kt(9.8,10,-5,10.7),kt(10,27.1,-23.7,-23.5),kt(10,27.1,10.5,10.7),kt(26.9,27.1,-23.5,ui-ge),kt(26.9,27.1,ui+ge,10.5)],uu=[kt(dr,as+.2,Vn-ge-.2,Vn-ge,-4.6,3.54),kt(dr,Hn,Vn+ge,Vn+ge+.2,-4.6,3.54),kt(Hn-.2,Hn,Vn+ge,ui-ge,-4.6,1.36),kt(as,as+.2,Vn-ge,ui+ge,-4.6,1.36),kt(26.9,Hn,ui-ge-.2,ui-ge,-4.6,-.25),kt(26.9,as+.2,ui+ge,ui+ge+.2,-4.6,-.25)],$r=[kt(-27.5,-10,9,23),kt(-10,-1.5,14.5,17.5),kt(-4.5,-1.5,-5,14.5),kt(-4.5,10,-8,-5)],ia=[kt(-27.7,-27.5,8.8,14.4),kt(-27.7,-27.5,17.6,23.2),kt(-27.5,-10,8.8,9),kt(-27.5,-10,23,23.2),kt(-10,-9.8,8.8,14.5),kt(-10,-9.8,17.5,23.2),kt(-10,-4.5,14.3,14.5),kt(-10,-1.3,17.5,17.7),kt(-4.7,-4.5,-8.2,14.5),kt(-1.5,-1.3,-5,17.5),kt(-4.5,10,-8.2,-8),kt(-1.5,10,-5,-4.8)],ls=[kt(-10.36,-9.8,14.5,17.5),kt(9.8,10.36,-8,-5)],{west:Bi,east:cs,north:ur,south:fr}=jn,{lip:Zo,wall:Nm,bottom:cu,z:fi,half:di}=xt,sa=[kt(Bi-.18,cs+.18,ur-.18,ur),kt(Bi-.18,cs+.18,fr,fr+.18),kt(cs,cs+.18,ur,fr),kt(Bi-.18,Bi,ur,fi-di),kt(Bi-.18,Bi,fi+di,fr),kt(Zo,cu,fi-di-.14,fi-di,-4.6,0),kt(Zo,cu,fi+di,fi+di+.14,-4.6,0)],fu=[kt(Bi,cs,ur,fi-di,-.37,-.16),kt(Bi,cs,fi+di,fr,-.37,-.16),kt(Nm,cs,fi-di,fi+di,-.37,-.16),kt(Bi,cs,ur,fr,-4.6-.21,-4.6)],ra=[...na,...uu,...ia,...sa],Cf=[0,-4.6].map(n=>kt(-27.6,-27.45,14.4,17.6,n,n+3)),zm=kt(-31.5,-31.3,14.2,17.8,-4.6,3.1);function du(n,t=0){if(n.z<=fr&&n.x<=cs)return n.x>Zo&&n.x<cu&&Vi(n.z,t)||n.x>=Bi&&n.z>=ur;if(n.x<ke.west)return n.x>=xe.back&&n.x<xe.front&&pr(n.z)||$r.some(r=>Math.abs(n.x-r.x)<=r.w/2&&Math.abs(n.z-r.z)<=r.d/2);if(!hu(n,t))return!1;let{x:e,z:i}=n;return e>=ke.west&&e<=ke.east&&i>=ke.north&&i<=ke.south||e>=dr&&e<=as&&Cs(i)||e>=Hn&&e<=as&&i>=Vn-ge&&i<=ui+ge||e>=ke.east&&e<=as&&Math.abs(i-ui)<=ge}var Rf=[];function pu(n,t,e,i,r,s){for(let o=0;o<r;o++){let a={x:n+e*(s?(o+.5)/r:.5),z:t+i*(s?.5:(o+.5)/r)},h=Ef(a);Rf.push({...a,w:s?e/r:e,d:s?i:i/r,h,bottom:h-.35})}}pu(dr,Vn-ge,Hn-dr,2*ge,66,!0);pu(Hn,Vn-ge,2*ge,2*ge,1,!0);pu(Hn,Vn+ge,2*ge,ui-Vn-2*ge,83,!1);var Fm=Jr.flatMap(({z:n,sign:t,y:e})=>Array.from({length:32},(i,r)=>{let s=(r+.5)*Math.PI/64,o=Hn+Ci*Math.cos(s),a=n+t*Ci*Math.sin(s);return kt(o-.073,o+.073,a-.073,a+.073,e,e+3.4)})),Pf=[...Fm,...fu,...yc,kt(Zo-.15,Zo,fi-di,fi+di,-4.6,0),zm,kt(-31.5,-27.5,14.2,14.4,-4.6,3.1),kt(-31.5,-27.5,17.6,17.8,-4.6,3.1),kt(-27.6,-27.4,14.4,17.6,-4.6+2.82,0),...$r.flatMap(n=>[{...n,bottom:-.52,h:-.27},{...n,bottom:-4.6-.2,h:-4.6}]),...ra,...Rf,kt(10,27.48,-23.5,10.5,-.25,0),kt(10,as,-23.5,10.5,-4.6-.25,-4.6),...[[-23.5,Vn-ge],[Vn+ge,10.5]].map(([n,t])=>kt(dr,dr+.15,n,t,0,3.6))];var ve={west:-27.5,east:27.5,north:-31,south:22},X={start:10.62,end:16.34,north:13.52,south:17.28,steps:22,back:18.18,front:10.45,rail:13.24,stockNorth:5.46,storeNorth:4.56,storeSouth:8.84},bn=(X.north+X.south)/2,sn=({x:n,z:t})=>n>=X.start&&n<X.end&&t>X.north&&t<X.south,jr=[{kind:"rxShelves",x:13.68,z:4.86,w:6.44,d:.6,h:2.38},{kind:"rxIsland",x:13.39,z:6.98,w:2.28,d:.7,h:1.22},{kind:"rxCounter",x:16.1,z:6.38,w:.88,d:2.44,h:1.03},{kind:"rxDrawers",x:17.94,z:6.78,w:.48,d:3.92,h:2.48}],If={x:jr[2].x,z:jr[2].z+.55,y:jr[2].h+.03},Ft={x:-14.25,parts:13.7,bay:18.3,back:26,width:5.96,post:1.77,carZ:22.06,rise:2.03},oa=n=>n<-10&&n>-18.5?Ft.back:ve.south,mu=[-1,1].map(n=>({kind:"hoist",x:Ft.x+n*Ft.post,z:Ft.carZ,w:.57,d:.7,h:4.16})),gu=[{kind:"toolwall",x:Ft.x,z:9.52,w:7.72,d:.94,h:1.07},{kind:"oilRack",x:-17.79,z:22.88,w:.69,d:3.82,h:2.25},{kind:"wheels",x:-10.79,z:24.99,w:.8,d:.8,h:1.43},{kind:"compressor",x:-10.89,z:20.49,w:.89,d:1.01,h:1.75},...mu],aa=[{x:Ft.x,z:Ft.carZ,w:2.04,d:4.62,bottom:Ft.rise+.21,h:Ft.rise+.96},{x:Ft.x,z:Ft.carZ+.17,w:1.84,d:2.51,bottom:Ft.rise+.96,h:Ft.rise+1.52},...[-1,1].flatMap(n=>[{x:Ft.x+n*1.2,z:Ft.carZ,w:1.23,d:1.95,bottom:Ft.rise-.012,h:Ft.rise+.23},...[-1.388,1.471].map(t=>({x:Ft.x+n*.98,z:Ft.carZ+t,w:.27,d:.75,bottom:Ft.rise,h:Ft.rise+.77}))])],Rs=[{id:"rialto",side:-1,z:-12,size:3.8,label:"Rialto"},{id:"diner",side:-1,z:2,size:3.6,label:"Night Owl"},{id:"auto",side:-1,z:16,size:4.6,label:"Auto shop"},{id:"garage",side:1,z:-17,size:8.6,label:"Parking"},{id:"hotel",side:1,z:-3,size:3.6,label:"Laurel Hotel"},{id:"pharm",side:1,z:11,size:3.8,label:"Pharmacy"}],Cn=[{name:"Mercer Street",short:"Mercer",x:-.55,z:12,yaw:0,color:"#e8cab1"},{name:"Night Owl Diner",short:"Diner",x:-14.75,z:3.65,yaw:.02,color:"#7fe2d5",arrival:{x:-14.3,z:6.02,yaw:Math.PI,pitch:-.255}},{name:"Rialto Theatre",arrival:{x:1.25,z:-12,yaw:-Math.PI/2,pitch:.28},short:"Rialto",x:-11.5,z:-12,yaw:-Math.PI/2,color:"#ffac7e"},{name:"Service Alley",short:"Alley",x:-21.2,z:12.9,yaw:-.18,color:"#83c2cb"},{name:"East End Auto",short:"Auto",x:-11.45,z:16,yaw:-Math.PI/2,color:"#c2bd98",arrival:{x:-18.97,z:16,yaw:Math.PI/2,pitch:.015}},{name:"Laurel Hotel",short:"Hotel",x:12.75,z:-3.7,yaw:2.86,color:"#ffb262"},{name:"Parking Garage",short:"Garage",x:11.6,z:-17,yaw:1.49,color:"#9ccaff",arrival:{x:23.72,z:-16.125,yaw:Math.PI/2,pitch:.036}},{name:"Utility Yard",short:"Yard",x:20.65,z:12.8,yaw:.21,color:"#e9c86f"},{name:"Pharmacy Walk",short:"Walk",x:11.6,z:11,yaw:Math.PI/2,color:"#a9e4ae",arrival:{x:.35,z:11,yaw:Math.PI/2,pitch:.013}}];function Hi({x:n,z:t}){return Math.abs(n)<10?0:n<0?n<-18.5?3:t<-5?2:t>9?4:1:t<-10?6:n>18.5?7:t<4?5:8}var mr=[];function Be(n,t,e,i,r="brick",s=4.18){mr.push({x:(n+t)/2,z:(e+i)/2,w:t-n,d:i-e,finish:r,h:s})}Be(-27.5,-10,-31,-19,"brick",10);Be(-27.5,-18.5,19,22,"brick",10);Be(10,27.5,-31,-24,"concrete",9);Be(10,27.5,18,22,"brick",9);for(let n of Rs){let t=n.z-n.size/2,e=n.z+n.size/2,i=n.side<0,r=i?-18.5:10,s=i?-10:18.5,o=Math.max(n.z-7,i?-19:-24),a=Math.min(n.z+7,i?19:18);if(n.id==="pharm"){Be(10,18.5,o,X.storeNorth,"shop"),Be(X.back,18.5,X.storeNorth,t,"rear");for(let[h,c]of[[10,10.51],[12.58,14.38],[17.36,18.5]])Be(h,c,X.storeSouth,t,"partition");Be(10,18.5,e,X.north,"partition"),Be(10,18.5,X.south,a,"shop"),Be(X.end,18.5,X.north,X.south,"rear",4.06)}else if(n.id==="auto"){for(let[h,c]of[[r,Ft.x-Ft.width/2],[Ft.x+Ft.width/2,s]])Be(h,c,t-.29,t,"partition"),Be(h,c,e,e+.29,"partition");for(let[h,c]of[[r,r+.36],[s-.36,s]])Be(h,c,9.05,t,"shop"),Be(h,c,e,Ft.back,"shop",5);Be(r,s,Ft.back-.3,Ft.back,"concrete",5)}else if(n.id==="rialto")Be(r,s,o,t,"stairwell"),Be(r,s,e,a,"partition");else for(let h of[!0,!1]){if(!h&&n.id==="garage")continue;let c=i===h?s-.34:r;Be(c,c+.34,o,t,h?"shop":"rear"),Be(c,c+.34,e,a,h?"shop":"rear")}}Be(-18.5,-10,-5.04,-4.75,"partition");Be(-18.5,-10,8.75,9.05,"partition");Be(10,18.5,-10.16,-9.8,"partition");Be(10,18.5,3.75,4.08,"partition");var gr={kind:"jukebox",x:-14.3,z:8.26,w:1.12,d:.83,h:1.96},Ps=[...jr,...gu,{kind:"counter",x:-16.4,z:-1.94,w:1.12,d:4.56,h:1.22},{kind:"shelf",x:-14.38,z:-4.48,w:6.88,d:.53,h:2.45},{kind:"booth",x:-11.52,z:-1.96,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-11.52,z:6.12,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-17.02,z:6.12,w:2.14,d:3.17,h:1.31},gr,{kind:"desk",x:14.13,z:1.24,w:4.71,d:1.14,h:1.25},{kind:"mail",x:14.19,z:3.43,w:5.6,d:.55,h:2.7},{kind:"sofa",x:14.35,z:-8.91,w:3.55,d:1.1,h:1.16},{kind:"table",x:14.25,z:-6.88,w:1.9,d:1,h:.67},...[11.43,17.05].flatMap(n=>[-6.02,-.06].map(t=>({kind:"column",x:n,z:t,w:.78,d:.78,h:4.2}))),...[17.7,24.55].flatMap(n=>[-21.2,-12.6].map(t=>({kind:"pillar",x:n,z:t,w:.95,d:.95,h:4.35}))),{kind:"island",x:22.74,z:-3.2,w:3.5,d:6.9,h:3.46},{kind:"crate",x:26.38,z:5.9,w:2.06,d:3.14,h:1.56},{kind:"crate",x:-26.35,z:-7.8,w:2.14,d:3.2,h:1.56},{kind:"crate",x:-19.78,z:8.25,w:2.46,d:2.7,h:1.56},{kind:"crate",x:-23.75,z:4.1,w:1.82,d:1.77,h:1.56}],xu=[...[-8.4,0,8.4].flatMap(n=>[-30.4,21.4].map(t=>({x:n,z:t}))),...[-9.35,9.35].flatMap(n=>[-21,-6,12].map(t=>({x:n,z:t}))),{x:-26.7,z:-18.3},{x:-26.8,z:17.8},{x:-27,z:0},{x:26.7,z:-22.75},{x:26.7,z:16.6},{x:26.7,z:1.5}],rn=(n,t=0)=>t<-1.7?.15:Math.max(0,Math.min(.15,(Math.abs(n)-6.1)*.25));function bu(n){let t=gr.x-n.x,e=gr.z-gr.d/2-n.z;return!n.climb&&n.y>=0&&n.y<.75&&e>0&&Math.hypot(t,e)<=2.36&&Math.sin(n.yaw)*t-Math.cos(n.yaw)*(e+.22)>.67*Math.hypot(t,e+.22)&&n.pitch<.69&&n.pitch>-1.33}var vc=class{constructor(t,e){J(this,"media");J(this,"sound");J(this,"mixer");J(this,"analyser");J(this,"bins",new Uint8Array(128));J(this,"serial",0);J(this,"requested",!1);J(this,"active",!1);J(this,"volume",.6);J(this,"level",0);J(this,"failed",!1);this.media=t,this.sound=e,t.onended=()=>{t.ended&&this.stop()},t.onerror=()=>{this.requested&&t.error&&this.fault()}}get engaged(){return this.requested}get playing(){return this.active&&this.requested&&!this.media.paused&&this.media.readyState>=2}get time(){return this.requested?this.media.currentTime:0}get duration(){return this.media.duration||0}get muted(){return this.volume===0||this.sound.muted||!this.sound.volume}get action(){return this.failed?"Retry jukebox":this.engaged?this.playing?"Stop jukebox":"Cancel loading":"Play jukebox"}connect(){let t=this.sound.ctx;if(!(!t||!this.sound.master||this.mixer))try{let e=t.createGain(),i=t.createAnalyser();i.fftSize=256,i.minDecibels=-68,i.maxDecibels=-8,i.smoothingTimeConstant=.42,t.createMediaElementSource(this.media).connect(i).connect(e).connect(this.sound.master),this.analyser=i,this.mixer=e}catch{}}mix(t){this.volume=t,this.mixer&&this.sound.ctx?this.mixer.gain.setTargetAtTime(.42*t,this.sound.ctx.currentTime,.025):(this.media.muted=this.muted,this.media.volume=t*this.sound.volume*.42)}toggle(){if(this.requested){this.stop();return}this.failed=!1,this.requested=!0,this.start()}setActive(t){t!==this.active&&(this.active=t,this.requested&&(t?this.start():(this.serial++,this.media.pause())))}start(){if(!this.active)return;let t=++this.serial,e=this.media;this.sound.start(),(!e.getAttribute("src")||e.error)&&(e.src=e.dataset.track),this.connect(),this.mixer&&(e.muted=!1,e.volume=1,this.mixer.gain.value=.42*this.volume),this.mix(this.volume);try{e.play().catch(()=>{t===this.serial&&this.fault()})}catch{this.fault()}}fault(){this.stop(),this.failed=!0}stop(){this.serial++,this.requested=!1,this.failed=!1,this.media.pause(),this.media.currentTime&&(this.media.currentTime=0),this.level=0}pulse(){if(!this.playing||!this.analyser)return 0;this.analyser.getByteFrequencyData(this.bins);let t=(this.bins[0]+this.bins[1]+this.bins[2])/765,e=Math.max(0,Math.min(1,(t-.41)*2.6));return this.level+=(e-this.level)*(e>this.level?.82:.32),this.level}};var Rt=4.06,zf=3.28,yn=7.51,Ls=10.35,Om=9.14,Is=[{side:-1,z:2,name:"Night Owl Dispatch"},{side:1,z:11,name:"Pharmacy Stockroom"}],no={x:-14.22,z:2,y:Rt},Wn={x:4.35,z:-1.68};function Gi(n){if(n.x>Ls-.23&&n.x<=X.back&&n.z>=X.stockNorth&&(n.z<=X.north||n.z<=X.south&&n.x>=X.end))return Is[1];if(-n.x>Ls-.23&&-n.x<16.12&&Math.abs(n.z-Is[0].z)<4.14)return Is[0]}function ca(n,t,e,i,r,s,o){return{x:n,z:t,w:e,d:i,h:r,host:{x:n,z:t,w:e,d:i,h:r,kind:s},label:o}}var la=[-1,1].map(n=>ca(n*(yn+Ls)/2,-4.5,Ls-yn,53,Rt,"awning","Awning")),vu=[ca(-13.1,2,6,8.2,Rt,"office",Is[0].name),ca((10.1+X.back)/2,(X.stockNorth+X.south)/2,X.back-10.1,X.south-X.stockNorth,Rt,"office",Is[1].name)],Mu=[{x:(10+X.back)/2,z:(X.stockNorth+X.north)/2,w:X.back-10,d:X.north-X.stockNorth,h:Rt},{x:(X.end+X.back)/2,z:bn,w:X.back-X.end,d:X.south-X.north,h:Rt}],Lf=(X.end-X.start)/X.steps,Tc=Array.from({length:X.steps},(n,t)=>({x:X.start+(t+.5)*Lf,z:bn,w:Lf,d:X.south-X.north,h:Rt*(t+1)/X.steps})),ha=n=>Math.max(0,Math.min(Rt,(n-X.start)*Rt/(X.end-X.start))),km=ca((X.start+X.end)/2,bn,X.end-X.start,X.south-X.north,Rt,"stairs","Pharmacy stairs");function Ff(n){return{...km,h:ha(n)}}var ua=[{side:-1,z:-26,count:5,name:"North End"},{side:-1,z:2,count:5,name:"Night Owl"},{side:-1,z:16,count:3,name:"East End Auto"},{side:1,z:-16,count:3,name:"Parking"},{side:1,z:11,count:3,name:"Pharmacy"}].map(n=>({...n,floors:Array.from({length:n.count},(t,e)=>ca(n.side*(yn+Ls)/2,n.z,Ls-yn,5.88,Rt+(e+1)*zf,"escape",n.name+" \xB7 L"+(e+2)))})),Of=[...la,...vu,...ua.flatMap(n=>n.floors)],xr=ua.flatMap(n=>{let t=la.find(e=>e.x*n.side>0);return n.floors.map((e,i)=>{let r=i%2===0?-1:1,s=n.side*Om,o=n.z+r*1.86,a=i===0?t:n.floors[i-1],h={x:s,z:o,w:1.26,d:1.34,h:e.h},c=o+r*.55,l=n.z+r*.77;return{tower:n,index:i+1,dir:r,x:s,z:o,plane:c,approach:l,low:a,high:e,side:n.side,hole:h}})}),Qr=new Map([[vu[1],Mu]]);for(let n of xr){let{high:t,hole:e}=n,i=t.x-t.w/2,r=t.x+t.w/2,s=t.z-t.d/2,o=t.z+t.d/2,a=e.x-e.w/2,h=e.x+e.w/2,c=e.z-e.d/2,l=e.z+e.d/2,d=(f,g,p,m)=>({x:(f+g)/2,z:(p+m)/2,w:g-f,d:m-p,h:t.h});Qr.set(t,[d(i,r,s,c),d(i,r,l,o),d(i,a,c,l),d(h,r,c,l)])}var kf=(n,t,e)=>Math.abs(n.x-t.x)<t.w/2+e-1e-6&&Math.abs(n.z-t.z)<t.d/2+e-1e-6;function to(n,t,e=n.y){if(sn(n)||e<Rt-1e-5||Math.abs(n.x)<yn-t)return;let i;for(let r of Of)r.h<=e+1e-5&&Math.abs(n.x-r.x)<r.w*.5+t&&Math.abs(n.z-r.z)<r.d*.5+t&&(!Qr.has(r)||Qr.get(r).some(s=>kf(n,s,t)))&&(!i||i.h<r.h||r.host.kind==="office")&&(i=r);return i}function Df(n){let t=n.x<0?-1:1;return ua.filter(e=>e.side===t).reduce((e,i)=>Math.abs(e.z-n.z)<Math.abs(i.z-n.z)?e:i)}function Ec(n){let t=Af(n)??ou(n);if(t)return t;if(n.x<-10&&n.x>-18.5&&n.y<Rt&&n.z>9.05){if(n.z<Ft.parts)return"East End \xB7 Parts";if(n.z>Ft.bay)return"East End \xB7 Lift bay"}if(sn(n))return"Pharmacy stairs";if(n.y<Rt&&n.x>10&&n.x<=X.back&&n.z>X.storeNorth&&n.z<X.storeSouth)return"Pharmacy";if(n.climb?.ride)return n.climb.ride.ladder.tower.name+" \xB7 Ladder";if(n.y>=Rt-.001)return Gi(n)?.name??to(n,.32)?.label}function Bf(n,t){return{x:n.x,z:n.approach,surface:t?n.high:n.low,ride:{ladder:n,up:t}}}function Su(n,t){if(!n.grounded||n.climb||n.y<Rt-.001)return null;for(let e of xr){let i=Math.abs(n.y-e.low.h)<.01;if(!i&&Math.abs(n.y-e.high.h)>.01)continue;let r=(n.z-e.tower.z)*e.dir;if(!(-Math.cos(t)*e.dir<.56||Math.abs(n.x-e.x)>.64||r<.28||r>2.13))return Bf(e,i)}return null}var yu=n=>{let t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)};function Vf(n){let t=n.climb,{ladder:e}=t.ride,i=t.progress,r=yu(i/.2),s=yu((i-.8)/.2);n.x=t.from.x+(e.x-t.from.x)*r,n.z=t.from.z+(e.z-t.from.z)*r+(t.z-e.z)*s;let o=yu((i-.21)/.58);n.y=t.from.y+(t.surface.h-t.from.y)*o+.045*Math.sin(Math.PI*i)}function Hf(n,t,e,i){let r=Math.sign(n.x),s=Math.hypot(t,e);if(t*r<.32*s||!s||n.y>=Rt||n.y<2.25)return null;let o=yn-.32-Math.abs(n.x);if(o<-.03||o>i*t*r/s)return null;let a=n.z+Math.max(0,o+.27)*e/(t*r);return a<ve.north+.34||a>ve.south-.34?null:{x:r*(yn+.52),z:a,surface:la[r===1?1:0]}}var eo=[],wu=[];function on(n,t,e,i,r,s=3.75,o=30){eo.push({x:n*(t+e)*.5,z:(i+r)*.5,w:e-t,d:r-i,h:o,bottom:s})}for(let{side:n,z:t}of Is){if(on(n,10,10.45,-31,t-1.28,3.75,Rt+2.8),on(n,10,10.45,t+1.28,22,3.75,Rt+2.8),n>0?on(n,10,18.5,-31,22,Rt+2.8):(on(n,10,18.5,-31,-19,Rt+2.8),on(n,10,18.5,-5,22,Rt+2.8),on(n,10,18.5,-19,-5,11.1)),n===1){on(1,10.38,18.5,-31,X.stockNorth),on(1,10.38,18.5,X.south,22),on(1,X.back,18.5,X.stockNorth,X.south),on(1,10.38,X.end,X.rail,X.north,Rt,Rt+1.16),on(1,10.38,X.front,X.north,X.south),on(1,X.front,X.back,X.stockNorth,X.stockNorth+.76,Rt,Rt+2.46);continue}on(n,10.38,18.5,-31,-19),on(n,10.38,18.5,-5,t-3.96),on(n,10,10.55,-19,-5,Rt+2.8),on(n,10.38,18.5,t+3.96,22),on(n,15.87,18.5,t-3.96,t+3.96),on(n,14.76,15.9,t-2.31,t+2.31,Rt,Rt+1.05);for(let e of[-1,1])on(n,11.36,15.28,t+e*3.53-.44,t+e*3.53+.44,Rt,Rt+2.53)}for(let n of Of)for(let t of Qr.get(n)??[n])wu.push({...t,bottom:n.h-(n.host.kind==="awning"?1.12:.16)});for(let n of xr){eo.push({x:n.x,z:n.plane,w:1.06,d:.074,bottom:n.low.h,h:n.high.h+.91});for(let t of[-1,1])eo.push({x:n.x+t*n.hole.w/2,z:n.z,w:.056,d:n.hole.d,bottom:n.high.h,h:n.high.h+.88})}var Sc=[...eo,...wu];function Gf(n){if(n.climb?.ride)return 32;if(sn(n))return Rt+2.72;if(n.y<Rt-.001)return 1/0;if(Gi(n))return Rt+2.72;for(let t of wu)if(t.h>n.y+.01&&Math.abs(t.x-n.x)<=t.w*.5+.12&&Math.abs(t.z-n.z)<=t.d*.5+.12)return t.h-.23;return 32}function Wf(n,t,e,i){let r=n.x,s=n.z,o=to(n,i),a=o?.host.kind==="escape"&&n.y-o.h<.95?o:void 0,h=c=>n.y<c.h-1e-4&&n.y+1.56>c.bottom&&Math.abs(n.x-c.x)<c.w/2+i-1e-6&&Math.abs(n.z-c.z)<c.d/2+i-1e-6;n.x+=t,a&&Math.abs(n.x)<yn+i&&(n.x=Math.sign(r)*(yn+i)),Sc.some(h)&&(n.x=r),n.z=Math.max(ve.north+i,Math.min(ve.south-i,n.z+e)),a&&Math.abs(n.z-a.z)>a.d/2-i&&(n.z=a.z+Math.sign(n.z-a.z)*(a.d/2-i)),Sc.some(h)&&(n.z=s)}function Uf(n,t){return{x:n.x,z:n.approach,board:Bf(n,t),fromY:t?n.low.h:n.high.h}}function Tu(n,t){let i=t.filter(r=>r.x*n.x>0).reduce((r,s)=>Math.abs(r.z-n.z)<Math.abs(s.z-n.z)?r:s);return{x:i.x-Math.sign(i.x)*(i.w/2+.49),z:i.z,roof:i}}function Bm(n,t,e){let{x:i,z:r,roof:s}=Tu(t,e),o=n.grounded&&e.find(a=>n.x*t.x>0&&Math.abs(a.h-n.y)<.02&&kf(n,a,.27));if(o){let a=Math.sign(o.x);return{x:o.x+a*.51,z:o.z,fromY:o.h,board:{x:a*(yn+.52),z:o.z,surface:la[a>0?1:0],leap:!0}}}return{x:i,z:r,fromY:0,board:{x:s.x,z:s.z,surface:s}}}function Vm(n,t){let e=Gi(n),i=Gi(t),r=e??i;if(!r||e===i)return t;let s=!!e,o=r.side;return Math.abs(n.z-r.z)>.58?{x:o*(s?11.48:8.85),z:r.z}:{x:o*(s?8.85:11.48),z:r.z}}var Xf={x:X.start+1,z:bn},_u={x:(X.end+X.back)/2,z:bn},wc={x:_u.x,z:11.7},Nf=n=>n.x>=X.end&&n.z>X.rail-.42,Eu=n=>Gi(n)===Is[1]||sn(n)?Xf:null;function Hm(n,t){return Nf(n)&&t.x<X.end+.34||Nf(t)&&n.x<X.end+.34?wc:t}function Mc(n,t){let e=Vm(n,t);if(Gi(n)===Is[1])return Hm(n,e);if(Gi(n))return e;let i=Math.sign(n.x)*8.03;return Math.abs(e.z-n.z)>1.02?Math.abs(n.x-i)>.18?{x:i,z:n.z}:{x:i,z:e.z}:e}function qf(n,t,e){let i=t.climb??t,r=t.climb?.surface.h??t.y,s=r>=Rt-.001?to({x:i.x,z:i.z,y:r},.32):void 0,o=n.y>=Rt-.001?to(n,.27):void 0,a=sn(i);if(sn(n))return a?i:s&&s.x>0?_u:{x:9.42,z:bn};if(!o)return s?Eu(i)??Bm(n,i,e):null;if(o===vu[1]&&(!s||s.x<0))return n.x<X.end+.34&&n.z<X.rail?wc:n.z<X.north+.46?_u:a?i:Xf;if(o===la[1]&&a)return Mc(n,wc);let h=Df(n),c=Math.round((o.h-Rt)/zf),l=s&&s.x*n.x>0,d=l&&s.host.kind==="escape"?Df(s):null;if(c>0&&(!l||d!==h||s.h<o.h))return Uf(xr.find(f=>f.tower===h&&f.index===c),!1);if(!l)return Mc(n,{x:Math.sign(n.x)*6.26,z:5.35});if(d&&s.h>o.h){let f=Uf(xr.find(g=>g.tower===d&&g.index===c+1),!0);return c?f:Mc(n,f)}return c?i:Mc(n,i)}var Ri=window.dcStartup,fa=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0||new URLSearchParams(location.search).get("touch")==="1",Au=new URLSearchParams(location.search).get("low")==="1",br=fa||Au;async function Wi(n,t){if(Ri.stopped())throw new Error("Startup interrupted");if(Ri.status(n,t),await new Promise(e=>setTimeout(e,20)),Ri.stopped())throw new Error("Startup interrupted")}var Cu=n=>{let t=Math.min(1,Math.max(n,0));return t*t*(3-2*t)},Ac=class{constructor(){J(this,"hatchOpening",!1);J(this,"hatchProgress",0);J(this,"released",!1);J(this,"door",0);J(this,"height",0);J(this,"destination",0);J(this,"travel",0);J(this,"riding",!1);J(this,"opening",!1);J(this,"tunnel",0)}get hatchOpen(){return this.hatchProgress===1}nearHatch(t){return t.y===0&&t.x>=xt.lip-2.35&&t.x<=xt.lip+.09&&Vi(t.z)}get linked(){return this.tunnel===1}get busy(){return this.travel>0}docked(t){return!this.busy&&this.height===t&&this.door===1}get barriers(){let t=Cf.filter(e=>!this.docked(e.bottom));return this.hatchOpen||t.push(Tf),this.linked?t:t.concat(ls)}action(t){if(t.climb||!t.grounded||this.busy)return"";if(!this.hatchOpening&&this.nearHatch(t))return"Open hatch";let e=Xt(t)?-4.6:0;return e===-4.6&&!this.opening&&t.x<=-10&&t.x>=-12.35&&Math.abs(t.z-xe.z)<1.8?"Unlock tunnel":!pr(t.z)||t.x>xe.front+2.35||t.y!==e?"":this.released?this.door<1?"":e!==this.height?"Call lift":t.x>xe.front-.72?"":e===0?"Ride to B1":"Ride to alley":"Unlock shutter"}hint(t){if(Xt(t)&&!pi(t)){for(let e of Zr)if(Math.abs(t.x-e.x)<1.25&&Math.abs(t.z-e.z)<2.1)return"Locked \xB7 "+e.label}return this.nearHatch(t)&&this.hatchOpening?this.hatchOpen?"\u2193 Rialto storage":"Opening hatch":t.y===0&&t.x>xt.lip&&t.x<xt.wall&&Math.abs(t.z-xt.z)<2.75&&!this.hatchOpening?"Hatch \xB7 Approach from alley":!this.linked&&_c(t)?this.opening?"Unlocking\u2026":"Locked \xB7 Release at B1":this.opening&&!this.linked?"Releasing both doors":!pr(t.z)||t.x>xe.front+2.35||t.climb?"":this.busy?(this.riding?"":"Calling \xB7 ")+(this.destination===0?"\u2191 Service Alley":"\u2193 B1 \xB7 Utilities"):this.released&&this.door<1?"Opening shutter":this.docked(Xt(t)?-4.6:0)&&t.x>xe.front-.72?"Step into lift":""}use(t){let e=this.action(t);return e?(e==="Open hatch"?this.hatchOpening=!0:e==="Unlock shutter"?this.released=!0:e==="Unlock tunnel"?this.opening=!0:(this.riding=t.x<xe.front,this.destination=this.height===0?-4.6:0,this.travel=3.25),!0):!1}step(t,e){if(this.hatchOpening&&(this.hatchProgress=Math.min(1,this.hatchProgress+t/.87)),this.opening&&(this.tunnel=Math.min(1,this.tunnel+t/1.12)),!this.busy)return this.released&&(this.door=Math.min(1,this.door+t/.92)),!1;this.travel=Math.max(0,this.travel-t);let i=3.25-this.travel;this.door=1-Cu(i/.6)+Cu((i-2.65)/.6);let r=this.destination===0?-4.6:0;return this.height=r+(this.destination-r)*Cu((i-.6)/2.05),this.riding&&(e.y=this.height,e.moving=0,e.vy=0,e.grounded=!0),this.busy?!1:(this.riding=!1,this.door=1,!0)}};var Ye=(n,t,e)=>Math.max(t,Math.min(e,n)),Us=[{kind:"car",x:14.03,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:21.33,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:26.02,z:11.63,w:2.15,d:4.7,h:1.5},{kind:"bin",x:-26.45,z:11.76,w:1.65,d:3.3,h:1.4},{kind:"bin",x:19.54,z:5.47,w:1.65,d:3.3,h:1.4},{kind:"truck",x:4.35,z:1.2,w:2.55,d:5.75,h:2.55},{kind:"wreck",x:-3.65,z:-8.6,w:2.2,d:4.9,h:1.52},{kind:"car",x:-5.1,z:8.6,w:2.15,d:4.7,h:1.5},{kind:"car",x:5,z:-20.8,w:2.15,d:4.7,h:1.5},{kind:"wreck",x:4.9,z:17.3,w:2.2,d:4.9,h:1.5},{kind:"truck",x:-4.9,z:-25,w:2.55,d:5.75,h:2.55},{kind:"divider",x:2.6,z:-10.4,w:4.2,d:.66,h:.86},{kind:"divider",x:-.5,z:-22.5,w:3.5,d:.66,h:.86},{kind:"divider",x:-.5,z:18.7,w:4,d:.66,h:.86},{kind:"bin",x:-8.94,z:-2.6,w:1.65,d:3.3,h:1.4},{kind:"bin",x:-19.48,z:-6,w:1.65,d:3.3,h:1.4}],Ns=[[-7.12,15],[7.12,7.35],[-7.12,-2],[7.12,-10.1],[-7.12,-18.6],[7.12,-26]],Xi=[...Us,wf,...Ns.map(([n,t])=>({x:n,z:t,w:.4,d:.4,h:8,kind:"pole"})),...mr.map(n=>({...n,kind:n.finish==="stairwell"?"stairwell":"wall"})),...Ps];function an(n,t,e,i){return Math.abs(n-i.x)<i.w/2+e&&Math.abs(t-i.z)<i.d/2+e}var Gm={crate:"Crate",bin:"Dumpster",counter:"Counter",desk:"Front desk",divider:"Barrier",sofa:"Sofa",table:"Table"},Ds=Xi.flatMap(n=>{let{x:t,z:e,w:i,d:r,kind:s}=n;function o(a,h,c,l){return{host:n,x:t,z:e+(a+h)*.5,w:i,d:h-a,h:c,label:l}}return s==="car"?[o(-r/2,-.87,.925,"Hood"),o(-.87,1.14,1.51,"Car roof"),o(1.14,r/2,.978,"Trunk")]:s==="truck"?[o(-r/2,-.89,2.63,"Van roof"),o(-.89,1.23,2.31,"Cab roof"),o(1.23,r/2,1.404,"Hood")]:[{...n,host:n,label:Gm[s]??""}]}),yr=[...[...ra,...ta,...Ko,...$o,...jo].map(n=>({...n,host:n,h:n.kind==="wall"?n.h:-4.6+n.h,label:n.kind==="crate"?"Crate":""})),...Jo.flatMap(n=>{let t=n.side?-1:1;return[[-1.745,1.21,.978,"Trunk"],[-.135,2.01,1.51,"Car roof"],[1.61,1.48,.925,"Hood"]].map(([e,i,r,s])=>({host:n,x:n.x+t*Number(e),z:n.z,w:Number(i),d:n.d,h:-4.6+Number(r),label:String(s)}))})],Wm=Ds.filter(n=>n.label),Nn=1e-6;function io(n,t,e,i,r){let s=(i.x-i.w/2-r-n.x)*t,o=(i.x+i.w/2+r-n.x)*t,a=(i.z-i.d/2-r-n.z)*e,h=(i.z+i.d/2+r-n.z)*e,c=Math.max(0,Math.min(s,o),Math.min(a,h));return c<=Math.min(Math.max(s,o),Math.max(a,h))?c:1/0}function Qn(n,t,e,i=0){let r=1/(t.x-n.x||1e-9),s=1/(t.z-n.z||1e-9);if(Xt(n)||Xt(t)){if(Xt(n)!==Xt(t)){let o=Xt(n)?t:n,a=Xt(n)?n:t;return o.x<=xt.lip&&a.x>xt.lip&&a.x<xt.bottom&&Vi(n.z,e)&&Vi(t.z,e)?!0:o.x>=26.85&&a.x>=Jt.edge&&Cs(n.z,e)&&Cs(t.z,e)}for(let o of yr)if(!(o.label&&i<0&&o.h<=i)&&io(n,r,s,o,e)<=1)return!1;return!0}if(nn(n)||nn(t)){for(let o of xc)if(o.h>i+1&&o.bottom<i+1&&io(n,r,s,o,e)<=1)return!1;return!0}if(i>=Rt){for(let o of eo)if(o.bottom<=i+1.42&&o.h>i&&io(n,r,s,o,e)<=1)return!1;return!0}for(let o of i>0?Ds:Xi)if(o.h>i&&io(n,r,s,o,e)<=1)return!1;return!0}function da(n,t,e=1/0){if(Xt(n)){let s;for(let o of yr)o.label&&o.h<=e+Nn&&o.h>(s?.h??-4.6)&&an(n.x,n.z,t-Nn,o)&&(s=o);return s}let i=_f(n);if(i)return i;if(sn(n))return Ff(n.x);if(e>=Rt&&Number.isFinite(e)){let s=to({...n,y:e},t);if(s)return s}let r;for(let s of Wm)s.h<=e+Nn&&s.h>(r?.h??0)&&an(n.x,n.z,t-Nn,s)&&(r=s);return r}function so(n,t){return!n.label||n.h>t+Nn}function pa(n,t,e,i,r,s=!1){if(pi(n)||r?.hatchOpen&&n.x<=xt.lip+.055&&n.x+t>xt.lip&&Vi(n.z,i)&&n.y>=0){n.x+=t,n.z=Ye(n.z+e,xt.z-xt.half+i,xt.z+xt.half-i),n.y=bc(n.x),n.grounded=!0,n.vy=0;return}if(n.x+t<xe.front+i&&pr(n.z,i)&&s&&r?.docked(Xt(n)?-4.6:0)){n.x=Math.max(xe.back+i,n.x+t),n.z=Ye(n.z+e,xe.z-xe.half+i,xe.z+xe.half-i);return}if(Xt(n)){let h=Gn(n);if(n.x=Math.max(xe.front+i,n.x+t),!r?.linked)for(let l of ls)an(n.x,n.z,i-Nn,l)&&(n.x=l.x+Math.sign(n.x-l.x)*(l.w/2+i));if(n.x<Jt.edge&&Cs(n.z,i)&&n.y>-1.7&&h>-1.7){(n.grounded||n.y<0)&&(n.y=0),Yf(n,0,e,i);return}for(let l of yr)so(l,n.y)&&an(n.x,n.z,i-Nn,l)&&(n.x=l.x+Math.sign(n.x-l.x)*(l.w/2+i));n.z+=e;for(let l of yr)so(l,n.y)&&an(n.x,n.z,i-Nn,l)&&(n.z=l.z+Math.sign(n.z-l.z)*(l.d/2+i));if(!r?.linked)for(let l of ls)an(n.x,n.z,i-Nn,l)&&(n.z=l.z+Math.sign(n.z-l.z)*(l.d/2+i));hu(n,i,!0);let c=Gn(n);(n.grounded&&n.y<=h+Nn||n.y<c)&&(n.y=c,n.vy=0,n.grounded=!0);return}if(vf(n,t,e,i))return;let a=sn(n);if(a?(n.x+=t,n.z=Ye(n.z+e,X.north+i,X.south-i)):n.y>=Rt?Wf(n,t,e,i):Yf(n,t,e,i),a||sn(n)){let h=ha(n.x);(n.grounded||n.y<=h)&&(n.y=h,n.vy=0,n.grounded=!0)}}function Yf(n,t,e,i){let{north:r,east:s,west:o}=ve,a=n.x,h=n.z,c=()=>n.y>.36&&n.z>=Ft.bay&&n.x<-10&&aa.some(d=>n.y+1.6>d.bottom&&an(n.x,n.z,i,d)),l=Cs(n.z,i);n.x=Ye(n.x+t,o+i,l?s+.25:s-i),c()&&(n.x=a),n.y>1.56&&Math.abs(n.x)<10&&Math.abs(n.x)>yn-i&&(n.x=Math.sign(n.x)*(yn-i));for(let d of Ds)so(d,n.y)&&an(n.x,n.z,i-Nn,d)&&(n.x=d.x+(n.x>d.x?1:-1)*(d.w/2+i));if(n.x>s-i){n.z=Ye(n.z+e,Jt.top-Jt.half+i,Jt.top+Jt.half-i),n.x>=s&&n.grounded&&(n.y=Gn(n));return}n.z=Ye(n.z+e,r+i,oa(n.x)-i),c()&&(n.z=h);for(let d of Ds)so(d,n.y)&&an(n.x,n.z,i-Nn,d)&&(n.z=d.z+(n.z>d.z?1:-1)*(d.d/2+i))}function ma(n,t,e,i=.32,r=.83,s=1.68){if(pi(n)||n.y>=Rt||sn(n)||nn(n))return null;let o=Xt(n)?yr:Ds,a=Xt(n)?null:Hf(n,t,e,r);if(a&&a.surface.h-n.y<=s)return a;let h=Math.hypot(t,e);if(h<.001)return null;t/=h,e/=h;let c=1/(t||1e-9),l=1/(e||1e-9),d,f=r;for(let u of o){if(!so(u,n.y))continue;let b=io(n,c,l,u,i-Nn);b<f&&(d=u,f=b)}if(!d?.label||d.h-n.y>s+Nn)return null;let g=d,p=(u,b,y)=>u+Ye(y-u,-Math.max(0,b/2-i-.055),Math.max(0,b/2-i-.055)),m=p(g.x,g.w,n.x+t*(f+i+.39)),x=p(g.z,g.d,n.z+e*(f+i+.39));if((m-n.x)*t+(x-n.z)*e<.48*Math.hypot(m-n.x,x-n.z)||!Xt(n)&&(m<ve.west+i||m>ve.east-i||x<ve.north+i||x>ve.south-i))return null;for(let u of o)if(!(u===g||!so(u,n.y))&&io(n,1/(m-n.x||1e-9),1/(x-n.z||1e-9),u,i-Nn)<=1)return null;return{x:m,z:x,surface:g}}function Rc(n,t,e){n.climb={...t,from:{x:n.x,y:n.y,z:n.z},progress:0,duration:e},n.grounded=!1,n.vy=0}var Cc=n=>{let t=Ye(n,0,1);return t*t*(3-2*t)};function Ru(n,t){let e=n.climb;e.progress=Math.min(1,e.progress+t/e.duration);let i=e.progress;if(e.leap){let r=Cc(i);n.x=e.from.x+(e.x-e.from.x)*r,n.z=e.from.z+(e.z-e.from.z)*r,n.y=e.from.y+(e.surface.h-e.from.y)*Cc(i/.79)+.34*Math.sin(i*Math.PI)}else if(e.ride)Vf(n);else{let r=Cc((i-.33)/.67);n.x=e.from.x+(e.x-e.from.x)*r,n.z=e.from.z+(e.z-e.from.z)*r,n.y=e.from.y+(e.surface.h-e.from.y)*Cc(i/.72)+.064*Math.sin(i*Math.PI)}return i<1?!1:(n.y=e.surface.h,n.climb=null,n.grounded=!0,n.vy=0,!0)}function Zf(n){if(n.x<xe.front+.4&&pr(n.z))return Gn(n)+2.64;if(Xt(n))return Math.min(2.81,Gn(n)+3.59);let t=nn(n);if(t)return t===5&&n.z>-12?7.24:10.96;let e=Gf(n);if(e!==1/0)return e+rn(n.x,n.y);if(n.x>9.5&&n.x<10.58&&(n.z>=X.storeNorth&&n.z<=X.storeSouth||n.z>=X.north&&n.z<=X.south))return 2.6;let i=Hi(n);if(i===4&&n.z>Ft.bay){let r=3.15;for(let s of aa)an(n.x,n.z,.325,s)&&(r=Math.min(r,s.bottom+rn(n.x,n.y)-.065));return r}return i===6?2.82:i===5||i===1?2.62:i!==0&&i!==7&&i!==3?2.76:i===0&&Math.abs(n.x)>7.33?2.98:30}function Kf(n,t){return Math.max(.89,Math.min(t,Zf(n)-rn(n.x,n.y)-n.y))}function Pc(n,t,e){let i=n.y;n.vy-=18*t,n.y+=n.vy*t;let s=da(n,e,i)?.h??Gn(n),o=Math.max(s,Zf(n)-1.58);n.y>o&&n.vy>0&&(n.y=Math.max(i,o),n.vy=0),n.grounded=n.y<=s,n.grounded&&(n.y=s,n.vy=0)}var _a=1/90,Jf=24,va=1.35,Du=3;function cn(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}var xa=.51,ba=.153,Qf=()=>({melee:!1,side:0,forward:0,sprint:!1,duck:!1,jump:!1,fire:!1,reload:!1,aim:!1});function Ic(n){let t=n.climb?Math.sin(n.climb.progress*Math.PI):0;return n.scale*(1-.24*t-(n.y>1.1&&Hi(n)===6?.16:0))}var ya=(ve.east-ve.west)*2-1,td=(Ft.back-ve.north)*2-1,hs=ya*td,Lc=127,ed=94,ro=hs+Lc*ed,oo={x:ve.west+.5,z:ve.north+.5,w:ya,h:td,start:0},_r={x:xe.front,z:-23.5,w:Lc,h:ed,start:hs},qi=Array.from({length:ro},(n,t)=>{let{x:e,z:i,w:r,start:s}=t<hs?oo:_r;return{x:e+(t-s)%r*.5,z:i+Math.floor((t-s)/r)*.5,y:s?-4.6:0}}),nd=[...ea,...ra],zs=qi.map((n,t)=>t<hs?n.z<oa(n.x)&&!Xi.some(e=>an(n.x,n.z,.31,e)):du(n,.31)&&!nd.some(e=>an(n.x,n.z,.31,e))),Xm=qi.map((n,t)=>t>=hs&&pi(n)&&n.x===xt.lip+.5),qm=qi.map((n,t)=>t>=hs&&ls.some(e=>an(n.x,n.z,.27,e))),Iu=new Int16Array(ro*4).fill(-1);function ao(n,t){for(let e=n*4;e<n*4+4;e++)if(Iu[e]===-1){Iu[e]=t;return}throw new Error("Extra navigation edge")}for(let n=0;n<ro;n++)if(zs[n]){let{start:t,w:e}=n<hs?oo:_r;for(let i of[n-1,n-e])i<t||!zs[i]||Math.abs(qi[i].x-qi[n].x)>.5||Qn(qi[n],qi[i],.27)&&(ao(n,i),ao(i,n))}for(let n=xt.z-1;n<=xt.z+1;n+=.5){let t=(n-oo.z)*2*ya+(xt.lip-oo.x)*2,e=hs+(n-_r.z)*2*Lc+(xt.lip+.5-_r.x)*2;Vi(n,.31)&&zs[t]&&zs[e]&&(ao(t,e),ao(e,t))}for(let n=-17;n<=-15.5;n+=.5){let t=(n-oo.z)*2*ya+ya-1,e=hs+(n-_r.z)*2*Lc+(Jt.edge-_r.x)*2;zs[t]&&zs[e]&&Cs(n,.31)&&(ao(t,e),ao(e,t))}function Pu(n){let t=Xt(n),e=t?_r:oo,i=Ye(Math.round((n.x-e.x)*2),0,e.w-1),r=Ye(Math.round((n.z-e.z)*2),0,e.h-1),s=e.start+i+r*e.w;if(zs[s])return s;let o=(t?ea:Xi).some(c=>an(n.x,n.z,0,c)),a=1/0,h=-1;for(let c=Math.max(0,r-5);c<=Math.min(e.h-1,r+5);c++)for(let l=Math.max(0,i-5);l<=Math.min(e.w-1,i+5);l++){let d=e.start+c*e.w+l;if(!zs[d])continue;let f=qi[d],g=(n.x-f.x)**2+(n.z-f.z)**2;if(g<a){let p=g+(o||Qn(n,f,0)?0:12);p<a&&(a=p,h=d)}}if(h<0)throw new Error("Position outside walkable map");return h}var Lu=class{constructor(){J(this,"next",new Int16Array(ro));J(this,"queue",new Int16Array(ro));J(this,"cost",new Int16Array(ro));J(this,"hatchOpen",!1);J(this,"linked",!1);J(this,"from",-1);J(this,"lastLower",!1);J(this,"lastX",1/0);J(this,"lastZ",1/0)}update(t){if(this.lastX===t.x&&this.lastZ===t.z&&this.lastLower===Xt(t))return;this.lastLower=Xt(t),this.lastX=t.x,this.lastZ=t.z;let e=Pu(t);if(this.from===e)return;this.from=e,this.next.fill(-1),this.cost.fill(-1),this.next[e]=e,this.cost[e]=0,this.queue[0]=e;let i=1;for(let r=0;r<i;r++){let s=this.queue[r];for(let o=s*4;o<s*4+4;o++){let a=Iu[o];if(a===-1)break;this.next[a]!==-1||!this.hatchOpen&&Xm[a]||!this.linked&&qm[a]||(this.next[a]=s,this.cost[a]=this.cost[s]+1,this.queue[i++]=a)}}}distance(t,e){return this.update(e),this.cost[Pu(t)]*.5}target(t,e){if(!this.linked&&Qo(t)!==Qo(e)&&(e={x:-26.8,z:16,...Qo(t)?{y:-4.6}:{}}),Qn(t,e,.27))return e;this.update(e);let i=Pu(t);for(let r=0;r<7;r++){let s=this.next[i];if(s<0||s===i||!Qn(t,qi[s],.26999))break;i=s}return qi[i]}};function ga(n,t,e,i,r,s){let o=(s.x-s.w/2-n.x)/(e||1e-9),a=(s.x+s.w/2-n.x)/(e||1e-9),h=(s.z-s.d/2-n.z)/(r||1e-9),c=(s.z+s.d/2-n.z)/(r||1e-9),l=s.bottom!==void 0&&s.bottom<0?.15:rn(s.x),d=((s.bottom===void 0?0:s.bottom+l)-t)/(i||1e-9),f=(s.h+l-t)/(i||1e-9),g=Math.max(.01,Math.min(o,a),Math.min(h,c),Math.min(d,f));return g<=Math.min(Math.max(o,a),Math.max(h,c),Math.max(d,f))?g:1/0}var $f=Ds.filter(n=>Math.abs(n.x)<6.1&&(n.label==="Car roof"||n.label==="Van roof")),jf=[...Ds.filter(n=>n.host.kind!=="stairwell"&&n.host.kind!=="hatch"),...xc,...Sc,...aa,...Tc,...Pf,...yr.filter(n=>n.host.kind!=="wall").map(n=>({...n,bottom:-4.6}))],Ym=[{x:-26.3,z:11.7,y:-4.6},{x:-11.2,z:21.1,y:-4.6},{x:-25.8,z:20.6,y:-4.6},{x:-11.1,z:10.9,y:-4.6}],Zm=[{x:11,z:-22.85},{x:25.75,z:-22.8},{x:11.02,z:9.72},{x:25.96,z:9.68}].map(n=>({...n,y:-4.6})),co=class{constructor(t=!1){J(this,"freight",new Ac);J(this,"task","search");J(this,"notice",0);J(this,"holdRail",0);J(this,"p",{x:-.55,z:12,y:0,yaw:0,pitch:-.046,eye:1.59,vy:0,grounded:!0,hp:100,charge:Jf,cool:0,reload:0,hurt:0,inv:0,aim:0,bob:0,moving:0,kick:0,flash:0,hit:0,critical:!1,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0});J(this,"mobs",[]);J(this,"flow",new Lu);J(this,"rand",cn(606));J(this,"time",0);J(this,"kills",0);J(this,"wave",1);J(this,"pending",5);J(this,"delay",2.8);J(this,"spawnIn",0);J(this,"serial",0);J(this,"stepAt",2);J(this,"endless",!1);J(this,"mode","survival");J(this,"state","running");J(this,"effects",[]);t&&(this.mode="field",this.delay=0,this.pending=0,this.wave=0)}useFreight(){return this.state!=="running"||!this.freight.use(this.p)?!1:(this.effect(this.freight.busy?"motor":"unlock"),!0)}get capacity(){return this.task==="open"?36:Jf}get objective(){return this.task==="open"?"Truck 04 open \xB7 36 charge":this.task==="carrying"?"Key found \xB7 Rear of Truck 04":"Truck 04 locked"}get atTruck(){let t=this.p;return!Xt(t)&&t.y<.7&&t.z<Wn.z&&Math.abs(t.x-Wn.x)<1.54&&Wn.z-t.z<1.94}checkKey(t){this.notice=Math.max(0,this.notice-t);let e=this.p;!e.grounded||e.climb||(this.task==="search"&&Math.abs(e.y-no.y)<.08&&Math.hypot(e.x-no.x,e.z-no.z)<1.38?(this.task="carrying",this.effect("key"),this.notice=3.4):this.task==="carrying"&&this.atTruck&&(this.task="open",e.charge=this.capacity,e.reload=0,this.effect("unlock"),this.notice=3.4))}truckTest(){return this.task!=="carrying"||!this.relocate(0)?!1:(Object.assign(this.p,{x:Wn.x-1.16,z:Wn.z-4.16,yaw:Math.PI-.27,pitch:-.033}),!0)}get remaining(){return this.pending+this.mobs.filter(t=>t.hp>0).length}effect(t,e=this.p,i=0){this.effects.push({kind:t,x:e.x,y:i,z:e.z})}add(t,e,i=0){let r={x:t,z:e,y:i,vy:0,grounded:!0,climb:null,stagger:0,shoveX:0,shoveZ:0,id:++this.serial,yaw:Math.atan2(this.p.x-t,this.p.z-e),hp:90,walk:this.rand()*6.28,dead:0,bite:.7,wind:0,pain:0,pace:1.15+Math.min(1.65,this.wave*.21)+this.rand()*.57,scale:.94+this.rand()*.12};return this.mobs.push(r),r}spawn(){let t=this.p,e=Xt(t)&&!lu(t)?[...xu,...Zm,...Ym]:xu;if(this.freight.riding)return!1;let i=e.filter(d=>this.wave!==1||Math.abs(t.x)>9.8||Math.abs(d.x)<10).filter(d=>Math.hypot(d.x-t.x,d.z-t.z)>(Qo(t)&&!this.freight.linked?6.5:10)&&!this.mobs.some(f=>Math.hypot(f.x-d.x,f.z-d.z)<.8));if(!i.length)return!1;let r=nn(t)?Yr:t.y>=Rt||t.climb?.ride?Eu(t)??Tu(t,$f):t,s=i.map(d=>({o:d,d:this.flow.distance(d,r)})).filter(d=>d.d>0).sort((d,f)=>d.d-f.d);if(!s.length)return!1;let o=s.filter(d=>d.d<Math.max(33,s[0].d+9)).map(d=>d.o),a=o.filter(d=>(d.x-t.x)*Math.sin(t.yaw)-(d.z-t.z)*Math.cos(t.yaw)>6),h=a.length&&(this.serial<3||this.rand()<.56)?a:o,c=h[Math.floor(this.rand()*h.length)],l=this.add(c.x,c.z,c.y);return this.effect("growl",l),!0}summon(){if(this.mode!=="field"||this.freight.riding||this.remaining>=12)return;let t=this.p;if(pi(t)||nn(t)||t.y>=Rt||sn(t)||t.climb?.ride){this.spawn();return}if(Xt(t)){for(let e of[9,6,4,2]){let i={x:t.x+e*Math.sin(t.yaw),z:t.z-e*Math.cos(t.yaw),y:-4.6};if(i.x>xe.front+.32&&du(i,.32)&&!this.freight.barriers.some(r=>ga(t,t.y+1.55,i.x-t.x,0,i.z-t.z,r)<1)&&Qn(t,i,.32)&&!nd.some(r=>an(i.x,i.z,.32,r))&&!this.mobs.some(r=>Math.hypot(i.x-r.x,i.z-r.z)<.72)){this.add(i.x,i.z,Gn(i));return}}this.spawn();return}for(let e of[9,6,4,2]){let i=t.x+e*Math.sin(t.yaw),r=t.z-e*Math.cos(t.yaw);if(!sn({x:i,z:r})&&Math.abs(i)<ve.east-.4&&r>-30.5&&r<oa(i)-.4&&Qn(t,{x:i,z:r},.37,t.y)&&!Xi.some(s=>an(i,r,.32,s))&&!this.mobs.some(s=>Math.hypot(i-s.x,r-s.z)<.7)){this.add(i,r);return}}this.spawn()}relocate(t){if(this.mode!=="field"||!Number.isInteger(t)||!Cn[t])return!1;this.freight.riding=!1,this.holdRail=0,this.notice=0;let{x:e,z:i,yaw:r}=Cn[t].arrival??Cn[t];return Object.assign(this.p,{x:e,z:i,yaw:r,y:0,vy:0,pitch:Cn[t].arrival?.pitch??-.046,grounded:!0,hurt:0,kick:0,hit:0,flash:0,moving:0,aim:0,eye:1.59,cool:0,reload:0,charge:this.capacity,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0,critical:!1}),this.mobs.length=0,this.effects.length=0,!0}practice(){return this.relocate(0)?(Object.assign(this.p,{x:-3.39,z:8.7,yaw:-Math.PI/2,pitch:-.267}),this.add(-8.5,8.7),!0):!1}nextWave(){this.state="running",this.wave++,this.pending=Math.min(30,2+this.wave*3),this.delay=5,this.spawnIn=0,this.p.hp=100,this.p.charge=this.capacity,this.p.reload=0,this.effect("clear")}shoot(){let t=this.p;t.charge--,t.cool=.148,t.kick=1,t.flash=.075,this.effect("shot");let e=Math.sin(t.yaw)*Math.cos(t.pitch),i=-Math.cos(t.yaw)*Math.cos(t.pitch),r=Math.sin(t.pitch),s=t.y+t.eye+rn(t.x,t.y),o=60,a,h=!1;for(let l of this.freight.barriers)o=Math.min(o,ga(t,s,e,r,i,l));for(let l of jf)o=Math.min(o,ga(t,s,e,r,i,l));for(let l of this.mobs)if(l.hp>0){let d=Ic(l);for(let[f,g,p]of[[1.59,.224,.245],[1.09,.345,.49],[.47,.27,.5]]){let m=g*l.scale/(p*d),x=l.x-t.x,u=(f*d+l.y+rn(l.x,l.y)-s)*m,b=l.z-t.z,y=e*e+r*r*m*m+i*i,M=x*e+u*r*m+b*i,v=M*M-y*(x*x+u*u+b*b-(g*l.scale)**2);if(v<0)continue;let E=(M-Math.sqrt(v))/y;E>0&&E<o&&(o=E,a=l,h=f>1.4)}}let c={x:t.x+e*o,z:t.z+i*o};a?(a.hp-=h?100:34,a.pain=.15,t.hit=.16,t.critical=h,a.hp<=0?(this.kills++,this.effect("kill",c,s+r*o)):this.effect("hit",c,s+r*o)):this.effect("impact",c,s+r*o)}climbTarget(){let t=this.p;if(!t.grounded||t.climb||t.swing>0)return null;let e=Su(t,t.yaw);return e||(t.pitch>.79?null:ma(t,Math.sin(t.yaw),-Math.cos(t.yaw),.32,this.standing()?.label==="Hood"?1.15:.83))}standing(){let t=this.p;return t.grounded&&t.y>Gn(t)+.01?da(t,.32,t.y):void 0}beginClimb(t){let e=this.p,i=t.surface.h-e.y;e.grab=0,Rc(e,t,t.ride?.up?1.34:t.ride?1.14:.21+.166*i),this.effect("climb")}traverse(t,e){let i=this.p,r=!t.duck,o=(t.duck?2.2:t.aim?2.6:t.sprint&&!t.fire&&!i.swing?6.55:4.1)*e/Math.max(1,Math.hypot(t.side,t.forward)),a=Math.cos(i.yaw),h=Math.sin(i.yaw),c=(t.side*a+t.forward*h)*o,l=(t.side*h-t.forward*a)*o;this.holdRail&&(t.forward<.2||-a*this.holdRail<.56||Math.abs(t.side)>.35?this.holdRail=0:(c=0,l=0));let d=Math.hypot(c,l)>.002;if(!i.climb&&!i.swing&&i.grounded&&r&&!this.holdRail&&t.forward>.38){let f=Su(i,i.yaw);f?.ride&&Math.abs(i.x-f.ride.ladder.x)<.42&&(i.z-f.ride.ladder.tower.z)*f.ride.ladder.dir>.79&&this.beginClimb(f)}if(t.jump&&!pi(i)&&i.grounded&&r&&!i.climb){let f=t.forward>=-.1?this.climbTarget():null;f&&(f.ride||!d||f.surface.h-i.y>1.02||["car","truck"].includes(f.surface.host.kind))?this.beginClimb(f):(i.vy=6.2,i.grounded=!1,i.grab=.54,i.altitude=i.y)}if(!i.climb&&d&&r&&!i.swing){if(i.grab>0&&t.forward>.15){let f=ma(i,c,l,.32,i.altitude>=2.25?.64:.27);f&&f.surface.h-i.altitude>1.02&&f.surface.h-i.altitude<=(f.surface.host.kind==="awning"?2.56:1.68)&&this.beginClimb(f)}else if(i.grounded&&i.y>Gn(i)+.5){let f=this.standing();if(f?.host.kind==="car"||f?.host.kind==="truck"){let g=ma(i,c,l,.32,.06,.7);g&&g.surface.host===f.host&&this.beginClimb(g)}}}if(i.grab=Math.max(0,i.grab-e),i.climb){let f=i.climb,g=Math.floor(f.progress*6);Ru(i,e)?(this.holdRail=f.ride&&t.forward>.2?f.ride.ladder.dir:0,i.land=.72,this.effect("land")):f.ride&&Math.floor(f.progress*6)!==g&&this.effect("rung"),i.moving*=Math.exp(-14*e)}else{let f=i.vy,g=i.x,p=i.z;Pc(i,e,.32),i.grounded&&(i.grab=0,f<-3.1&&(i.land=Math.min(1,-f*.12),this.effect("land"))),pa(i,c,l,.32,this.freight,!0);let m=Math.hypot(i.x-g,i.z-p);i.bob+=m*3.5,i.moving+=((i.grounded?Math.min(1,m/e*.22):0)-i.moving)*e*13,i.grounded&&i.bob>this.stepAt&&(this.stepAt=i.bob+Math.PI,this.effect("step"))}i.eye=Kf(i,i.eye+((t.duck?1.04:1.59)-i.eye)*e*14)}strike(){let t=this.p,e=Math.sin(t.yaw),i=Math.cos(t.yaw),r=1/0,s;for(let h of this.mobs){if(h.hp<=0)continue;let c=h.x-t.x,l=h.z-t.z,d=Math.hypot(c,l),f=h.y+rn(h.x,h.y)-t.y-rn(t.x,t.y),g=(e*c-i*l)/Math.max(.001,d);if(d>1.83||g<.59||Math.abs(f)>1.65||Math.hypot(d,f*.72)>1.94)continue;let p=f+1.32*Ic(h)-t.eye;if(Math.abs(Math.atan2(p,d)-t.pitch)>1.16)continue;let m=d+(.98-g)*.86;if(m>=r)continue;let x=t.y+rn(t.x,t.y)+t.eye;this.freight.barriers.some(u=>ga(t,x,c,p,l,u)<.98)||jf.some(u=>ga(t,x,c,p,l,u)<.98)||(s=h,r=m)}if(!s)return;let o=s;o.hp-=50,o.wind=0,o.bite=Math.max(.67,o.bite),o.pain=.15,o.stagger=.35;let a=Math.max(.01,Math.hypot(o.x-t.x,o.z-t.z));o.shoveX=(o.x-t.x)/a*3.95,o.shoveZ=(o.z-t.z)/a*3.95,t.hit=.175,t.impact=.13,t.critical=!1,o.hp<=0&&this.kills++,this.effect(o.hp<=0?"finish":"strike",o,o.y+rn(o.x,o.y)+1.34)}actions(t,e){let i=this.p;if(t.melee?i.punchQueue=.135:i.punchQueue=Math.max(0,i.punchQueue-e),!i.climb){if(!i.swing&&i.punchQueue>0&&(i.swing=xa,i.punchQueue=0,this.effect("swing")),i.swing>0){let r=i.swing;i.swing=Math.max(0,i.swing-e),r>xa-ba&&i.swing<=xa-ba&&this.strike();return}i.reload>0?(i.reload=Math.max(0,i.reload-e),i.reload||(i.charge=this.capacity,this.effect("ready"))):t.reload&&i.charge<this.capacity||!i.charge&&!i.cool?(i.reload=va,this.effect("reload")):t.fire&&!i.cool&&this.shoot()}}tick(t,e=_a){if(this.state!=="running")return;this.time+=e;let i=this.p;for(let s of["cool","hurt","inv","hit","flash","impact"])i[s]=Math.max(0,i[s]-e);i.kick*=Math.exp(-e*19),i.land*=Math.exp(-15*e),this.freight.step(e,i)&&this.effect("key"),(this.freight.linked!==this.flow.linked||this.freight.hatchOpen!==this.flow.hatchOpen)&&(this.flow.hatchOpen=this.freight.hatchOpen,this.flow.linked=this.freight.linked,this.flow.from=-1,this.flow.lastX=1/0),this.freight.riding||this.traverse(t,e),this.checkKey(e),this.actions(t,e),i.aim+=((t.aim&&!i.reload&&!i.swing&&!i.climb?1:0)-i.aim)*e*15,this.delay>0?(this.delay=Math.max(0,this.delay-e),this.delay||this.effect("wave")):this.pending&&(this.spawnIn-=e)<=0&&this.mobs.length<14&&this.spawn()&&(this.pending--,this.spawnIn=Math.max(.42,1.35-this.wave*.13));let r=i.climb?.surface??(i.y>Gn(i)+.15?da(i,.32,i.y):void 0);for(let s of this.mobs){if(s.hp<=0){if(s.climb){let y=s.climb;s.y<y.surface.h&&(s.x=y.from.x,s.z=y.from.z),s.climb=null}s.grounded||Pc(s,e,.27),s.stagger=0,s.pain=0,s.dead+=e;continue}if(s.pain=Math.max(0,s.pain-e),s.stagger=Math.max(0,s.stagger-e),s.climb){!s.stagger&&Ru(s,e)&&(s.bite=.34);continue}if((s.y!==0||Xt(s))&&Pc(s,e,.27),s.stagger>0){pa(s,s.shoveX*e,s.shoveZ*e,.27,this.freight);let y=Math.exp(-9*e);s.shoveX*=y,s.shoveZ*=y;continue}let o=Math.hypot(s.x-i.x,s.z-i.z),a=Math.max(i.y,s.y),h=!this.freight.riding&&Math.abs(s.y-i.y)<1.09,c=nn(s),l=nn(i)&&!c,d=c||l&&!Xt(s)&&s.y<1.2&&Math.abs(s.x-Yr.x)<.58&&s.z<-12&&s.z>=-13.9,f=d?Mf(s,i):l&&s.y<Rt&&!sn(s)?Yr:sn(i)||sn(s)||i.y>=Rt||s.y>=Rt||i.climb?.ride?qf(s,i,$f):null;if(f?.board&&s.grounded&&!s.wind&&Math.hypot(s.x-f.x,s.z-f.z)<.54&&Math.abs(s.y-f.fromY)<.08){let y=f.board;s.yaw=y.ride?y.ride.ladder.dir>0?0:Math.PI:Math.atan2(y.x-s.x,y.z-s.z),Rc(s,y,y.ride?1.95:y.leap?1.09:1.38),this.effect("scramble",s);continue}let g=!f&&r&&s.y>Gn(s)&&da(s,.27,s.y)?.host===r.host;if(!f&&r&&!s.wind&&s.grounded&&(g||r.h>s.y+.03)&&Xt(s)===Xt(i)&&an(s.x,s.z,.95,r.host)){let y=ma(s,i.x-s.x,i.z-s.z,.27,.65,2.68);if(y&&y.surface.host===r.host){s.yaw=Math.atan2(i.x-s.x,i.z-s.z),Rc(s,y,.58+.34*(y.surface.h-s.y)),this.effect("scramble",s);continue}}let p=f?d||sn(s)||s.y>=Rt||s.y>0&&Qn(s,f,.26999,s.y)?f:this.flow.target(s,f):g||s.y>Gn(s)&&Qn(s,i,.26999,s.y)?i:this.flow.target(s,i),m=Math.atan2(p.x-s.x,p.z-s.z);if(s.yaw+=Math.atan2(Math.sin(m-s.yaw),Math.cos(m-s.yaw))*e*11,s.bite-=e,s.wind>0){if(s.wind=Math.max(0,s.wind-e),s.wind===0&&o<1.6&&i.inv===0&&h&&Qn(s,i,0,a)&&this.mode==="survival"&&(i.hp=Math.max(0,i.hp-20),i.hurt=.52,i.inv=.64,this.effect("hurt",s),!i.hp)){this.state="lost";return}}else o<1.28&&s.bite<=0&&h&&Qn(s,i,0,a)&&(s.bite=1.45,s.wind=.34,this.effect("growl",s));let x=(s.pain>0?.18:s.wind?.35:1)*s.pace,u=0,b=0;(o>1.06||p!==i)&&(u=x*Math.sin(m),b=x*Math.cos(m),s.walk+=x*e*4.3);for(let y of this.mobs)if(y.hp>0&&y!==s&&Math.abs(y.y-s.y)<.8&&!f?.board){let M=s.x-y.x,v=s.z-y.z,E=Math.hypot(M,v);E<.75&&E>0&&(u+=M/E*(.75-E)*4,b+=v/E*(.75-E)*4)}if(pa(s,u*e,b*e,.27,this.freight),o<.73&&h&&Qn(s,i,0,a)){let y=Math.atan2(i.x-s.x,i.z-s.z);pa(s,-Math.sin(y)*(.73-o),-Math.cos(y)*(.73-o),.27,this.freight)}}this.mobs=this.mobs.filter(s=>s.dead<2.4),!this.remaining&&this.mode==="survival"&&(this.wave===Du&&!this.endless?(this.state="won",this.effect("clear")):this.nextWave())}};var Km=[[-3,4],[-14.22,2],[-14.27,-12],[-23,-3.2],[-14.25,16],[14.25,-3],[19.47,-17],[22.74,8],[14.25,11]];function id(n,t,e,i,r="search",s=!1){let o=n.getContext("2d"),a=ve.east-ve.west,h=Ft.back-ve.north,c=ve.south-ve.north;n.width=(a+4)*20,n.height=(h+4)*20,o.setTransform(20,0,0,20,n.width/2,(-ve.north+2)*20);function l(m,x,u,b,y,M){o.fillStyle=y,o.fillRect(m-u/2,x-b/2,u,b),M&&(o.lineWidth=.09,o.strokeStyle=M,o.strokeRect(m-u/2,x-b/2,u,b))}function d(m,x,u,b){o.beginPath(),o.arc(m,x,u,0,2*Math.PI),o.fillStyle=b,o.fill()}let f=Xt(t),g=[];if(f){let T=function(S){o.beginPath(),o.moveTo(M,v-E),o.arc(y,u.z,Ci,-Math.PI/2,0),o.arc(y,b.z,Ci,0,Math.PI/2),o.lineTo(ke.east,_+E),S?o.lineTo(ke.east,b.z):o.moveTo(ke.east,b.z),o.lineTo(y,b.z),o.lineTo(y,u.z),o.lineTo(M,u.z)};var p=T;let m=Math.min(n.width/74,n.height/54),x=2;o.setTransform(m,0,0,m,n.width/2-x*m,n.height/2),l((jn.west+jn.east)/2,(jn.north+jn.south)/2,jn.east-jn.west,jn.south-jn.north,"#624332","#deac67"),l((xt.lip+xt.bottom)/2,xt.z,xt.bottom-xt.lip,xt.half*2,"#9a8156");for(let S=0;S<9;S++)l(xt.lip+.29+S*.675,xt.z,.12,2.24,"#f1d2a1");for(let S of sa)l(S.x,S.z,S.w,S.d,"#e3c397");for(let S of $r)l(S.x,S.z,S.w,S.d,S.x<-10?"#564735":"#385057");for(let S of ia)l(S.x,S.z,S.w,S.d,"#c6cfc8");l(-29.4,xe.z,3.8,3.2,"#97723e","#ffce7e"),l((ke.east+ke.west)/2,Jt.end,ke.east-ke.west,ke.south-ke.north,"#2c3e46");for(let{x:S,z:w}of Kr)l(S,w,5.1,2.66,w<Jt.end?"#234f61":"#624132","#b6bab0");let[u,b]=Jr,{inside:y,edge:M,top:v,half:E,end:_}=Jt;T(!0),o.fillStyle="#556769",o.fill(),T(!1),o.strokeStyle="#c6cfc8",o.lineWidth=.2,o.stroke();for(let S of na)l(S.x,S.z,S.w,S.d,"#c6cfc8");for(let S of ea)l(S.x,S.z,S.w,S.d,S.kind==="crate"?"#926b40":S.kind==="car"?"#18272c":"#d4aa49","#c3b08d");o.font="bold 2.45px sans-serif",o.textBaseline="middle",o.textAlign="center",o.fillStyle="#aaddeb",o.fillText("P2",18.5,-26),o.fillText("\u2191 P1",30.5,-20),o.fillText("\u2191 N",-29,-21),o.fillStyle="#ffce87",o.fillText("B1  \xB7  STORAGE",-19,6.4),o.fillText("RIALTO",-15,-22);for(let S of Zr)l(S.x,S.z,2.26,.59,"#ff623c");o.fillStyle="#ffce87",o.fillText("LIFT",-29.4,12),o.fillStyle=s?"#8bf4d3":"#ff9070";for(let S of ls)l(S.x,S.z,.68,3,s?"#8bf4d3":"#ff684a");o.font="bold 2.04px sans-serif",o.fillText(s?"TUNNEL OPEN":"LOCKED",2.8,-10.7),n.onclick=i?S=>{let w=n.getBoundingClientRect(),C=x+((S.clientX-w.x)/w.width-.5)*n.width/m,I=((S.clientY-w.y)/w.height-.5)*n.height/m;Math.hypot(C-29.3,I+18)<2.4&&i(6)}:null}else{l(0,-4.5,a,c,"#34444a","#9eaeac"),l(0,-4.5,12.8,c,"#253136");for(let u=-29;u<22;u+=4)l(0,u,.126,1.93,"#869596");for(let u=-25;u<=25;u+=5)l(u,-4.5,.043,c,"#a0bec123");for(let u=-30;u<=20;u+=5)l(0,u,a,.043,"#a0bec123");for(let u of Rs){let{side:b,z:y,size:M}=u,v=Hi({x:b*14.25,z:y});l(b*14.25,y,8.5,["hotel","garage","diner"].includes(u.id)?13.83:M,Cn[v].color+(v===e?"71":"2c"));for(let E of u.id==="garage"?[10]:[10,18.5])l(E*b,y,.32,M,Cn[v].color)}l(Ft.x,17.5,8.5,17,"#364349");for(let[u,b]of[[9.05,Ft.parts],[Ft.bay,Ft.back]])l(Ft.x,(u+b)/2,8.5,b-u,Cn[4].color+(e===4?"66":"2b"));l(Ft.x,Ft.carZ,2.15,4.6,"#925f3e","#efac65"),l(Ft.x,Ft.carZ,1.88,2.25,"#2a3c47");let m=Cn[8].color;for(let[u,b]of[[X.storeNorth,X.storeSouth],[X.north,X.south]])l(14.25,(u+b)/2,8.5,b-u,m+(e===8?"66":"2c")),l(10,(u+b)/2,.32,b-u,m);for(let u=0;u<8;u++)l(X.start+u*(X.end-X.start)/8,bn,.2,2.82,"#adcbbe");for(let u of mr)l(u.x,u.z,u.w,u.d,"#121c21","#627075");for(let u of[-1,1])l((xt.lip+xt.wall)/2,xt.z+u*xt.half/2,xt.wall-xt.lip,xt.half,"#59686b","#ffca71");let x=nn({...t,y:t.y??0});if(x>=5){l(-14.35,-9.54,7.83,8.69,"#753e40","#e2b483"),x!==7?l(-11.48,-8.06,1.85,5.58,"#224548","#efce91"):l(-13.3,-11.72,5.14,.39,"#ff784a");for(let u=0;u<7;u++)l(-17.13,-11.4+u*.69,1.83,.31,"#e9bf87")}l(-14.39,-17.95,7.67,1.69,"#884745");for(let u of[-17.05,-14.25,-11.59])for(let b=0;b<5;b++)l(u,-16.81+b*.637,u===-14.25?2.89:1.89,.32,"#d6ac7c");for(let u of[...Us,...Ps])l(u.x,u.z,u.w,u.d,"#152125","#8a9390");for(let[u,b]of Ns)d(u,b,.247,"#a6a28f");if(l(Wn.x,1.2,2.38,5.47,r==="open"?"#3a9b84":"#ba8a37","#fff0cb"),o.fillStyle="#141d23",o.font="bold 1.49px sans-serif",o.textAlign="center",o.fillText("04",Wn.x,1.61),o.fillStyle="#b6bfbe",o.textAlign="center",o.textBaseline="middle",o.font="bold 1.5px sans-serif",o.fillText("N",-23.25,-23.17),o.beginPath(),o.moveTo(-23.25,-29.32),o.lineTo(-22.23,-25.01),o.lineTo(-23.25,-25.67),o.lineTo(-24.27,-25.01),o.closePath(),o.fill(),o.font="bold 1.97px sans-serif",l(-27.12,16,.75,3.2,"#ffd386"),l(27.12,Jt.top,.64,2.75,"#ffd386"),g=Km.map(([u,b],y)=>{let M=Cn[y].color;return Math.hypot(u-t.x,b-t.z)<3.09&&(y===0||y===3||y===7?b+=t.z>b?-4:4:u+=t.x>=u?-2.64:2.64),y===e&&d(u,b,2.02,"#fff9e3"),d(u,b,1.82,"#0a1015"),d(u,b,1.58,M),o.fillStyle="#11171a",o.fillText(String(y+1),u,b+.073),{x:u,z:b}}),r==="carrying"){let u=Wn.x,b=Wn.z-1.55;d(u,b,1.47,"#141a1c"),o.lineWidth=.18,o.strokeStyle="#ffcf60",o.beginPath(),o.arc(u-.49,b-.45,.47,0,Math.PI*2),o.moveTo(u-.16,b-.12),o.lineTo(u+.71,b+.75),o.lineTo(u+.98,b+.49),o.stroke()}}o.save(),o.translate(t.x,t.z),o.rotate(t.yaw),f&&o.scale(.93,.93),o.beginPath(),o.moveTo(0,0),o.arc(0,0,6,-2.16,-.98),o.closePath(),o.fillStyle="#ff6a2942",o.fill(),o.beginPath(),o.moveTo(0,-1.79),o.lineTo(1.21,1.25),o.lineTo(0,.73),o.lineTo(-1.21,1.25),o.closePath(),o.lineWidth=.29,o.strokeStyle="#fff5dc",o.stroke(),o.fillStyle="#ff5d21",o.fill(),o.restore(),f||(n.onclick=i?m=>{let x=n.getBoundingClientRect(),u=(m.clientX-x.left)/x.width*(a+4)-a/2-2,b=(m.clientY-x.top)/x.height*(h+4)+ve.north-2,y=g.findIndex(M=>Math.hypot(M.x-u,M.z-b)<2.51);y!==-1&&i(y)}:null)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Td=0,l0=1,Ed=2;var h0=1,Ad=2,Ki=3,xs=0,En=1,Ji=2,_s=0,bs=1,Ur=2,u0=3,f0=4,Cd=5,qs=100,Rd=101,Pd=102,Id=103,Ld=104,Dd=200,Ud=201,Nd=202,zd=203,tl=204,el=205,Fd=206,Od=207,kd=208,Bd=209,Vd=210,Hd=211,Gd=212,Wd=213,Xd=214,Rl=0,Pl=1,Il=2,Er=3,Ll=4,Dl=5,Ul=6,Nl=7,d0=0,qd=1,Yd=2,vs=0,Zd=1,Kd=2,Jd=3,$d=4,jd=5,Qd=6,tp=7;var p0=300,Nr=301,zr=302,zl=303,Fl=304,Ya=306,So=1e3,Ws=1001,nl=1002,Xn=1003,ep=1004;var Za=1005;var ii=1006,Ol=1007;var $i=1008;var ji=1009,m0=1010,g0=1011,Po=1012,kl=1013,tr=1014,Qi=1015,Io=1016,Bl=1017,Vl=1018,Lo=1020,x0=35902,b0=35899,y0=1021,_0=1022,bi=1023,wo=1026,Do=1027,v0=1028,Hl=1029,M0=1030,Gl=1031;var Wl=1033,Ka=33776,Ja=33777,$a=33778,ja=33779,Xl=35840,ql=35841,Yl=35842,Zl=35843,Kl=36196,Jl=37492,$l=37496,jl=37808,Ql=37809,th=37810,eh=37811,nh=37812,ih=37813,sh=37814,rh=37815,oh=37816,ah=37817,ch=37818,lh=37819,hh=37820,uh=37821,fh=36492,dh=36494,ph=36495,mh=36283,gh=36284,xh=36285,bh=36286;var Aa=2300,il=2301,Qc=2302,s0=2400,r0=2401,o0=2402;var np=3200,ip=3201;var sp=0,rp=1,Ms="",ni="srgb",Ar="srgb-linear",Ca="linear",be="srgb";var Tr=7680;var a0=519,op=512,ap=513,cp=514,S0=515,lp=516,hp=517,up=518,fp=519,sl=35044,w0=35048;var T0="300 es",Di=2e3,Ra=2001;var ys=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uu=Math.PI/180,rl=180/Math.PI;function Xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function Jm(n,t){return(n%t+t)%t}function Nu(n,t,e){return(1-e)*n+e*t}function Zi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var se=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ui=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let h=i[r+0],c=i[r+1],l=i[r+2],d=i[r+3],f=s[o+0],g=s[o+1],p=s[o+2],m=s[o+3];if(a===0){t[e+0]=h,t[e+1]=c,t[e+2]=l,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=g,t[e+2]=p,t[e+3]=m;return}if(d!==m||h!==f||c!==g||l!==p){let x=1-a,u=h*f+c*g+l*p+d*m,b=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let v=Math.sqrt(y),E=Math.atan2(v,u*b);x=Math.sin(x*E)/v,a=Math.sin(a*E)/v}let M=a*b;if(h=h*x+f*M,c=c*x+g*M,l=l*x+p*M,d=d*x+m*M,x===1-a){let v=1/Math.sqrt(h*h+c*c+l*l+d*d);h*=v,c*=v,l*=v,d*=v}}t[e]=h,t[e+1]=c,t[e+2]=l,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],h=i[r+1],c=i[r+2],l=i[r+3],d=s[o],f=s[o+1],g=s[o+2],p=s[o+3];return t[e]=a*p+l*d+h*g-c*f,t[e+1]=h*p+l*f+c*d-a*g,t[e+2]=c*p+l*g+a*f-h*d,t[e+3]=l*p-a*d-h*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,h=Math.sin,c=a(i/2),l=a(r/2),d=a(s/2),f=h(i/2),g=h(r/2),p=h(s/2);switch(o){case"XYZ":this._x=f*l*d+c*g*p,this._y=c*g*d-f*l*p,this._z=c*l*p+f*g*d,this._w=c*l*d-f*g*p;break;case"YXZ":this._x=f*l*d+c*g*p,this._y=c*g*d-f*l*p,this._z=c*l*p-f*g*d,this._w=c*l*d+f*g*p;break;case"ZXY":this._x=f*l*d-c*g*p,this._y=c*g*d+f*l*p,this._z=c*l*p+f*g*d,this._w=c*l*d-f*g*p;break;case"ZYX":this._x=f*l*d-c*g*p,this._y=c*g*d+f*l*p,this._z=c*l*p-f*g*d,this._w=c*l*d+f*g*p;break;case"YZX":this._x=f*l*d+c*g*p,this._y=c*g*d+f*l*p,this._z=c*l*p-f*g*d,this._w=c*l*d-f*g*p;break;case"XZY":this._x=f*l*d-c*g*p,this._y=c*g*d-f*l*p,this._z=c*l*p+f*g*d,this._w=c*l*d+f*g*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],h=e[9],c=e[2],l=e[6],d=e[10],f=i+a+d;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(l-h)*g,this._y=(s-c)*g,this._z=(o-r)*g}else if(i>a&&i>d){let g=2*Math.sqrt(1+i-a-d);this._w=(l-h)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+c)/g}else if(a>d){let g=2*Math.sqrt(1+a-i-d);this._w=(s-c)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(h+l)/g}else{let g=2*Math.sqrt(1+d-i-a);this._w=(o-r)/g,this._x=(s+c)/g,this._y=(h+l)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,h=e._y,c=e._z,l=e._w;return this._x=i*l+o*a+r*c-s*h,this._y=r*l+o*h+s*a-i*c,this._z=s*l+o*c+i*h-r*a,this._w=o*l-i*a-r*h-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let h=1-a*a;if(h<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*i+e*this._x,this._y=g*r+e*this._y,this._z=g*s+e*this._z,this.normalize(),this}let c=Math.sqrt(h),l=Math.atan2(c,a),d=Math.sin((1-e)*l)/c,f=Math.sin(e*l)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,h=t.w,c=2*(o*r-a*i),l=2*(a*e-s*r),d=2*(s*i-o*e);return this.x=e+h*c+o*d-a*l,this.y=i+h*l+a*c-s*d,this.z=r+h*d+s*l-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,h=e.z;return this.x=r*h-s*a,this.y=s*o-i*h,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zu.copy(this).projectOnVector(t),this.sub(zu)}reflect(t){return this.sub(zu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zu=new z,sd=new Ui,Yt=class n{constructor(t,e,i,r,s,o,a,h,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,h,c)}set(t,e,i,r,s,o,a,h,c){let l=this.elements;return l[0]=t,l[1]=r,l[2]=a,l[3]=e,l[4]=s,l[5]=h,l[6]=i,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],h=i[6],c=i[1],l=i[4],d=i[7],f=i[2],g=i[5],p=i[8],m=r[0],x=r[3],u=r[6],b=r[1],y=r[4],M=r[7],v=r[2],E=r[5],_=r[8];return s[0]=o*m+a*b+h*v,s[3]=o*x+a*y+h*E,s[6]=o*u+a*M+h*_,s[1]=c*m+l*b+d*v,s[4]=c*x+l*y+d*E,s[7]=c*u+l*M+d*_,s[2]=f*m+g*b+p*v,s[5]=f*x+g*y+p*E,s[8]=f*u+g*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],h=t[6],c=t[7],l=t[8];return e*o*l-e*a*c-i*s*l+i*a*h+r*s*c-r*o*h}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],h=t[6],c=t[7],l=t[8],d=l*o-a*c,f=a*h-l*s,g=c*s-o*h,p=e*d+i*f+r*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=d*m,t[1]=(r*c-l*i)*m,t[2]=(a*i-r*o)*m,t[3]=f*m,t[4]=(l*e-r*h)*m,t[5]=(r*s-a*e)*m,t[6]=g*m,t[7]=(i*h-c*e)*m,t[8]=(o*e-i*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let h=Math.cos(s),c=Math.sin(s);return this.set(i*h,i*c,-i*(h*o+c*a)+o+t,-r*c,r*h,-r*(-c*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fu.makeScale(t,e)),this}rotate(t){return this.premultiply(Fu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fu=new Yt;function E0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dp(){let n=Pa("canvas");return n.style.display="block",n}var rd={};function To(n){n in rd||(rd[n]=!0,console.warn(n))}function pp(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var od=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $m(){let n={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===be&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(r.r=Mo(r.r),r.g=Mo(r.g),r.b=Mo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ms?Ca:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return To("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return To("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ar]:{primaries:t,whitePoint:i,transfer:Ca,toXYZ:od,fromXYZ:ad,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:t,whitePoint:i,transfer:be,toXYZ:od,fromXYZ:ad,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}var oe=$m();function gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lo,ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lo===void 0&&(lo=Pa("canvas")),lo.width=t.width,lo.height=t.height;let r=lo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=lo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gs(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gs(e[i]/255)*255):e[i]=gs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jm=0,Eo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ou(r[o].image)):s.push(Ou(r[o]))}else s=Ou(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Ou(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ol.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qm=0,ku=new z,Fn=class n extends ys{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ws,r=Ws,s=ii,o=$i,a=bi,h=ji,c=n.DEFAULT_ANISOTROPY,l=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Xs(),this.name="",this.source=new Eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ku).x}get height(){return this.source.getSize(ku).y}get depth(){return this.source.getSize(ku).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==p0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case So:t.x=t.x-Math.floor(t.x);break;case Ws:t.x=t.x<0?0:1;break;case nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case So:t.y=t.y-Math.floor(t.y);break;case Ws:t.y=t.y<0?0:1;break;case nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=p0;Fn.DEFAULT_ANISOTROPY=1;var qe=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,h=t.elements,c=h[0],l=h[4],d=h[8],f=h[1],g=h[5],p=h[9],m=h[2],x=h[6],u=h[10];if(Math.abs(l-f)<.01&&Math.abs(d-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(l+f)<.1&&Math.abs(d+m)<.1&&Math.abs(p+x)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(g+1)/2,v=(u+1)/2,E=(l+f)/4,_=(d+m)/4,T=(p+x)/4;return y>M&&y>v?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=_/i):M>v?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=T/r):v<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),i=_/s,r=T/s),this.set(i,r,s,e),this}let b=Math.sqrt((x-p)*(x-p)+(d-m)*(d-m)+(f-l)*(f-l));return Math.abs(b)<.001&&(b=1),this.x=(x-p)/b,this.y=(d-m)/b,this.z=(f-l)/b,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends ys{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new Fn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Eo(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends al{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ia=class extends Fn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends Fn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ys=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(s,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dc.copy(i.boundingBox)),Dc.applyMatrix4(t.matrixWorld),this.union(Dc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),Uc.subVectors(this.max,Ma),ho.subVectors(t.a,Ma),uo.subVectors(t.b,Ma),fo.subVectors(t.c,Ma),Fs.subVectors(uo,ho),Os.subVectors(fo,uo),vr.subVectors(ho,fo);let e=[0,-Fs.z,Fs.y,0,-Os.z,Os.y,0,-vr.z,vr.y,Fs.z,0,-Fs.x,Os.z,0,-Os.x,vr.z,0,-vr.x,-Fs.y,Fs.x,0,-Os.y,Os.x,0,-vr.y,vr.x,0];return!Bu(e,ho,uo,fo,Uc)||(e=[1,0,0,0,1,0,0,0,1],!Bu(e,ho,uo,fo,Uc))?!1:(Nc.crossVectors(Fs,Os),e=[Nc.x,Nc.y,Nc.z],Bu(e,ho,uo,fo,Uc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},us=[new z,new z,new z,new z,new z,new z,new z,new z],Pi=new z,Dc=new Ys,ho=new z,uo=new z,fo=new z,Fs=new z,Os=new z,vr=new z,Ma=new z,Uc=new z,Nc=new z,Mr=new z;function Bu(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Mr.fromArray(n,s);let a=r.x*Math.abs(Mr.x)+r.y*Math.abs(Mr.y)+r.z*Math.abs(Mr.z),h=t.dot(Mr),c=e.dot(Mr),l=i.dot(Mr);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>a)return!1}return!0}var t1=new Ys,Sa=new z,Vu=new z,Cr=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):t1.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sa.subVectors(t,this.center);let e=Sa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Sa,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sa.copy(t.center).add(Vu)),this.expandByPoint(Sa.copy(t.center).sub(Vu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fs=new z,Hu=new z,zc=new z,ks=new z,Gu=new z,Fc=new z,Wu=new z,La=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Hu.copy(t).add(e).multiplyScalar(.5),zc.copy(e).sub(t).normalize(),ks.copy(this.origin).sub(Hu);let s=t.distanceTo(e)*.5,o=-this.direction.dot(zc),a=ks.dot(this.direction),h=-ks.dot(zc),c=ks.lengthSq(),l=Math.abs(1-o*o),d,f,g,p;if(l>0)if(d=o*h-a,f=o*a-h,p=s*l,d>=0)if(f>=-p)if(f<=p){let m=1/l;d*=m,f*=m,g=d*(d+o*f+2*a)+f*(o*d+f+2*h)+c}else f=s,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*h)+c;else f=-s,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*h)+c;else f<=-p?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-h),s),g=-d*d+f*(f+2*h)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-h),s),g=f*(f+2*h)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-h),s),g=-d*d+f*(f+2*h)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*h)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Hu).addScaledVector(zc,f),g}intersectSphere(t,e){fs.subVectors(t.center,this.origin);let i=fs.dot(this.direction),r=fs.dot(fs)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,h=i+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,h,c=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),l>=0?(s=(t.min.y-f.y)*l,o=(t.max.y-f.y)*l):(s=(t.max.y-f.y)*l,o=(t.min.y-f.y)*l),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(t.min.z-f.z)*d,h=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,h=(t.min.z-f.z)*d),i>h||a>r)||((a>i||i!==i)&&(i=a),(h<r||r!==r)&&(r=h),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,i,r,s){Gu.subVectors(e,t),Fc.subVectors(i,t),Wu.crossVectors(Gu,Fc);let o=this.direction.dot(Wu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ks.subVectors(this.origin,t);let h=a*this.direction.dot(Fc.crossVectors(ks,Fc));if(h<0)return null;let c=a*this.direction.dot(Gu.cross(ks));if(c<0||h+c>o)return null;let l=-a*ks.dot(Wu);return l<0?null:this.at(l/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class n{constructor(t,e,i,r,s,o,a,h,c,l,d,f,g,p,m,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,h,c,l,d,f,g,p,m,x)}set(t,e,i,r,s,o,a,h,c,l,d,f,g,p,m,x){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=h,u[2]=c,u[6]=l,u[10]=d,u[14]=f,u[3]=g,u[7]=p,u[11]=m,u[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/po.setFromMatrixColumn(t,0).length(),s=1/po.setFromMatrixColumn(t,1).length(),o=1/po.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),h=Math.cos(r),c=Math.sin(r),l=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=o*l,g=o*d,p=a*l,m=a*d;e[0]=h*l,e[4]=-h*d,e[8]=c,e[1]=g+p*c,e[5]=f-m*c,e[9]=-a*h,e[2]=m-f*c,e[6]=p+g*c,e[10]=o*h}else if(t.order==="YXZ"){let f=h*l,g=h*d,p=c*l,m=c*d;e[0]=f+m*a,e[4]=p*a-g,e[8]=o*c,e[1]=o*d,e[5]=o*l,e[9]=-a,e[2]=g*a-p,e[6]=m+f*a,e[10]=o*h}else if(t.order==="ZXY"){let f=h*l,g=h*d,p=c*l,m=c*d;e[0]=f-m*a,e[4]=-o*d,e[8]=p+g*a,e[1]=g+p*a,e[5]=o*l,e[9]=m-f*a,e[2]=-o*c,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let f=o*l,g=o*d,p=a*l,m=a*d;e[0]=h*l,e[4]=p*c-g,e[8]=f*c+m,e[1]=h*d,e[5]=m*c+f,e[9]=g*c-p,e[2]=-c,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let f=o*h,g=o*c,p=a*h,m=a*c;e[0]=h*l,e[4]=m-f*d,e[8]=p*d+g,e[1]=d,e[5]=o*l,e[9]=-a*l,e[2]=-c*l,e[6]=g*d+p,e[10]=f-m*d}else if(t.order==="XZY"){let f=o*h,g=o*c,p=a*h,m=a*c;e[0]=h*l,e[4]=-d,e[8]=c*l,e[1]=f*d+m,e[5]=o*l,e[9]=g*d-p,e[2]=p*d-g,e[6]=a*l,e[10]=m*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e1,t,n1)}lookAt(t,e,i){let r=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Bs.crossVectors(i,ti),Bs.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Bs.crossVectors(i,ti)),Bs.normalize(),Oc.crossVectors(ti,Bs),r[0]=Bs.x,r[4]=Oc.x,r[8]=ti.x,r[1]=Bs.y,r[5]=Oc.y,r[9]=ti.y,r[2]=Bs.z,r[6]=Oc.z,r[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],h=i[8],c=i[12],l=i[1],d=i[5],f=i[9],g=i[13],p=i[2],m=i[6],x=i[10],u=i[14],b=i[3],y=i[7],M=i[11],v=i[15],E=r[0],_=r[4],T=r[8],S=r[12],w=r[1],C=r[5],I=r[9],D=r[13],U=r[2],H=r[6],B=r[10],tt=r[14],W=r[3],ot=r[7],ft=r[11],bt=r[15];return s[0]=o*E+a*w+h*U+c*W,s[4]=o*_+a*C+h*H+c*ot,s[8]=o*T+a*I+h*B+c*ft,s[12]=o*S+a*D+h*tt+c*bt,s[1]=l*E+d*w+f*U+g*W,s[5]=l*_+d*C+f*H+g*ot,s[9]=l*T+d*I+f*B+g*ft,s[13]=l*S+d*D+f*tt+g*bt,s[2]=p*E+m*w+x*U+u*W,s[6]=p*_+m*C+x*H+u*ot,s[10]=p*T+m*I+x*B+u*ft,s[14]=p*S+m*D+x*tt+u*bt,s[3]=b*E+y*w+M*U+v*W,s[7]=b*_+y*C+M*H+v*ot,s[11]=b*T+y*I+M*B+v*ft,s[15]=b*S+y*D+M*tt+v*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],h=t[9],c=t[13],l=t[2],d=t[6],f=t[10],g=t[14],p=t[3],m=t[7],x=t[11],u=t[15];return p*(+s*h*d-r*c*d-s*a*f+i*c*f+r*a*g-i*h*g)+m*(+e*h*g-e*c*f+s*o*f-r*o*g+r*c*l-s*h*l)+x*(+e*c*d-e*a*g-s*o*d+i*o*g+s*a*l-i*c*l)+u*(-r*a*l-e*h*d+e*a*f+r*o*d-i*o*f+i*h*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],h=t[6],c=t[7],l=t[8],d=t[9],f=t[10],g=t[11],p=t[12],m=t[13],x=t[14],u=t[15],b=d*x*c-m*f*c+m*h*g-a*x*g-d*h*u+a*f*u,y=p*f*c-l*x*c-p*h*g+o*x*g+l*h*u-o*f*u,M=l*m*c-p*d*c+p*a*g-o*m*g-l*a*u+o*d*u,v=p*d*h-l*m*h-p*a*f+o*m*f+l*a*x-o*d*x,E=e*b+i*y+r*M+s*v;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/E;return t[0]=b*_,t[1]=(m*f*s-d*x*s-m*r*g+i*x*g+d*r*u-i*f*u)*_,t[2]=(a*x*s-m*h*s+m*r*c-i*x*c-a*r*u+i*h*u)*_,t[3]=(d*h*s-a*f*s-d*r*c+i*f*c+a*r*g-i*h*g)*_,t[4]=y*_,t[5]=(l*x*s-p*f*s+p*r*g-e*x*g-l*r*u+e*f*u)*_,t[6]=(p*h*s-o*x*s-p*r*c+e*x*c+o*r*u-e*h*u)*_,t[7]=(o*f*s-l*h*s+l*r*c-e*f*c-o*r*g+e*h*g)*_,t[8]=M*_,t[9]=(p*d*s-l*m*s-p*i*g+e*m*g+l*i*u-e*d*u)*_,t[10]=(o*m*s-p*a*s+p*i*c-e*m*c-o*i*u+e*a*u)*_,t[11]=(l*a*s-o*d*s-l*i*c+e*d*c+o*i*g-e*a*g)*_,t[12]=v*_,t[13]=(l*m*r-p*d*r+p*i*f-e*m*f-l*i*x+e*d*x)*_,t[14]=(p*a*r-o*m*r-p*i*h+e*m*h+o*i*x-e*a*x)*_,t[15]=(o*d*r-l*a*r+l*i*h-e*d*h-o*i*f+e*a*f)*_,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,h=t.z,c=s*o,l=s*a;return this.set(c*o+i,c*a-r*h,c*h+r*a,0,c*a+r*h,l*a+i,l*h-r*o,0,c*h-r*a,l*h+r*o,s*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,h=e._w,c=s+s,l=o+o,d=a+a,f=s*c,g=s*l,p=s*d,m=o*l,x=o*d,u=a*d,b=h*c,y=h*l,M=h*d,v=i.x,E=i.y,_=i.z;return r[0]=(1-(m+u))*v,r[1]=(g+M)*v,r[2]=(p-y)*v,r[3]=0,r[4]=(g-M)*E,r[5]=(1-(f+u))*E,r[6]=(x+b)*E,r[7]=0,r[8]=(p+y)*_,r[9]=(x-b)*_,r[10]=(1-(f+m))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=po.set(r[0],r[1],r[2]).length(),o=po.set(r[4],r[5],r[6]).length(),a=po.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ii.copy(this);let c=1/s,l=1/o,d=1/a;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=l,Ii.elements[5]*=l,Ii.elements[6]*=l,Ii.elements[8]*=d,Ii.elements[9]*=d,Ii.elements[10]*=d,e.setFromRotationMatrix(Ii),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Di,h=!1){let c=this.elements,l=2*s/(e-t),d=2*s/(i-r),f=(e+t)/(e-t),g=(i+r)/(i-r),p,m;if(h)p=s/(o-s),m=o*s/(o-s);else if(a===Di)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Ra)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Di,h=!1){let c=this.elements,l=2/(e-t),d=2/(i-r),f=-(e+t)/(e-t),g=-(i+r)/(i-r),p,m;if(h)p=1/(o-s),m=o/(o-s);else if(a===Di)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===Ra)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},po=new z,Ii=new Le,e1=new z(0,0,0),n1=new z(1,1,1),Bs=new z,Oc=new z,ti=new z,cd=new Le,ld=new Ui,xi=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],h=r[1],c=r[5],l=r[9],d=r[2],f=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},i1=0,hd=new z,mo=new Ui,ds=new Le,kc=new z,wa=new z,s1=new z,r1=new Ui,ud=new z(1,0,0),fd=new z(0,1,0),dd=new z(0,0,1),pd={type:"added"},o1={type:"removed"},go={type:"childadded",child:null},Xu={type:"childremoved",child:null},si=class n extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new xi,i=new Ui,r=new z(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new Yt}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.multiply(mo),this}rotateOnWorldAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.premultiply(mo),this}rotateX(t){return this.rotateOnAxis(ud,t)}rotateY(t){return this.rotateOnAxis(fd,t)}rotateZ(t){return this.rotateOnAxis(dd,t)}translateOnAxis(t,e){return hd.copy(t).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ud,t)}translateY(t){return this.translateOnAxis(fd,t)}translateZ(t){return this.translateOnAxis(dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?kc.copy(t):kc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(wa,kc,this.up):ds.lookAt(kc,wa,this.up),this.quaternion.setFromRotationMatrix(ds),r&&(ds.extractRotation(r.matrixWorld),mo.setFromRotationMatrix(ds),this.quaternion.premultiply(mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pd),go.child=t,this.dispatchEvent(go),go.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o1),Xu.child=t,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pd),go.child=t,this.dispatchEvent(go),go.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,t,s1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,r1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let d=h[c];s(t.shapes,d)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(s(t.materials,this.material[h]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];r.animations.push(s(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),c=o(t.textures),l=o(t.images),d=o(t.shapes),f=o(t.skeletons),g=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),h.length>0&&(i.materials=h),c.length>0&&(i.textures=c),l.length>0&&(i.images=l),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let h=[];for(let c in a){let l=a[c];delete l.metadata,h.push(l)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};si.DEFAULT_UP=new z(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new z,ps=new z,qu=new z,ms=new z,xo=new z,bo=new z,md=new z,Yu=new z,Zu=new z,Ku=new z,Ju=new qe,$u=new qe,ju=new qe,Gs=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Li.subVectors(t,e),r.cross(Li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Li.subVectors(r,e),ps.subVectors(i,e),qu.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(ps),h=Li.dot(qu),c=ps.dot(ps),l=ps.dot(qu),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,g=(c*h-a*l)*f,p=(o*l-a*h)*f;return s.set(1-g-p,p,g)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,i,r,s,o,a,h){return this.getBarycoord(t,e,i,r,ms)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,ms.x),h.addScaledVector(o,ms.y),h.addScaledVector(a,ms.z),h)}static getInterpolatedAttribute(t,e,i,r,s,o){return Ju.setScalar(0),$u.setScalar(0),ju.setScalar(0),Ju.fromBufferAttribute(t,e),$u.fromBufferAttribute(t,i),ju.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ju,s.x),o.addScaledVector($u,s.y),o.addScaledVector(ju,s.z),o}static isFrontFacing(t,e,i,r){return Li.subVectors(i,e),ps.subVectors(t,e),Li.cross(ps).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Li.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;xo.subVectors(r,i),bo.subVectors(s,i),Yu.subVectors(t,i);let h=xo.dot(Yu),c=bo.dot(Yu);if(h<=0&&c<=0)return e.copy(i);Zu.subVectors(t,r);let l=xo.dot(Zu),d=bo.dot(Zu);if(l>=0&&d<=l)return e.copy(r);let f=h*d-l*c;if(f<=0&&h>=0&&l<=0)return o=h/(h-l),e.copy(i).addScaledVector(xo,o);Ku.subVectors(t,s);let g=xo.dot(Ku),p=bo.dot(Ku);if(p>=0&&g<=p)return e.copy(s);let m=g*c-h*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(bo,a);let x=l*p-g*d;if(x<=0&&d-l>=0&&g-p>=0)return md.subVectors(s,r),a=(d-l)/(d-l+(g-p)),e.copy(r).addScaledVector(md,a);let u=1/(x+m+f);return o=m*u,a=f*u,e.copy(i).addScaledVector(xo,o).addScaledVector(bo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},Bc={h:0,s:0,l:0};function Qu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var he=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=oe.workingColorSpace){if(t=Jm(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Qu(o,s,t+1/3),this.g=Qu(o,s,t),this.b=Qu(o,s,t-1/3)}return oe.colorSpaceToWorking(this,r),this}setStyle(t,e=ni){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ni){let i=mp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=Mo(t.r),this.g=Mo(t.g),this.b=Mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ni){return oe.workingToColorSpace(Pn.copy(this),t),Math.round(ne(Pn.r*255,0,255))*65536+Math.round(ne(Pn.g*255,0,255))*256+Math.round(ne(Pn.b*255,0,255))}getHexString(t=ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Pn.copy(this),e);let i=Pn.r,r=Pn.g,s=Pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),h,c,l=(a+o)/2;if(a===o)h=0,c=0;else{let d=o-a;switch(c=l<=.5?d/(o+a):d/(2-o-a),o){case i:h=(r-s)/d+(r<s?6:0);break;case r:h=(s-i)/d+2;break;case s:h=(i-r)/d+4;break}h/=6}return t.h=h,t.s=c,t.l=l,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=ni){oe.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,i=Pn.g,r=Pn.b;return t!==ni?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Vs),this.setHSL(Vs.h+t,Vs.s+e,Vs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vs),t.getHSL(Bc);let i=Nu(Vs.h,Bc.h,e),r=Nu(Vs.s,Bc.s,e),s=Nu(Vs.l,Bc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new he;he.NAMES=mp;var a1=0,Zs=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=bs,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=el,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=a0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(i.blending=this.blending),this.side!==xs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==tl&&(i.blendSrc=this.blendSrc),this.blendDst!==el&&(i.blendDst=this.blendDst),this.blendEquation!==qs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==a0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let h=s[a];delete h.metadata,o.push(h)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rr=class extends Zs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=d0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new z,Vc=new se,c1=0,In=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sl,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vc.fromBufferAttribute(this,e),Vc.applyMatrix3(t),this.setXY(e,Vc.x,Vc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sl&&(t.usage=this.usage),t}};var Ua=class extends In{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Na=class extends In{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends In{constructor(t,e,i){super(new Float32Array(t),e,i)}},l1=0,mi=new Le,t0=new si,yo=new z,ei=new Ys,Ta=new Ys,_n=new z,Ve=class n extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(E0(t)?Na:Ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Yt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return t0.lookAt(t),t0.updateMatrix(),this.applyMatrix4(t0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ta.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(ei.min,Ta.min),ei.expandByPoint(_n),_n.addVectors(ei.max,Ta.max),ei.expandByPoint(_n)):(ei.expandByPoint(Ta.min),ei.expandByPoint(Ta.max))}ei.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)_n.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(_n));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],h=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)_n.fromBufferAttribute(a,c),h&&(yo.fromBufferAttribute(t,c),_n.add(yo)),r=Math.max(r,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new In(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let T=0;T<i.count;T++)a[T]=new z,h[T]=new z;let c=new z,l=new z,d=new z,f=new se,g=new se,p=new se,m=new z,x=new z;function u(T,S,w){c.fromBufferAttribute(i,T),l.fromBufferAttribute(i,S),d.fromBufferAttribute(i,w),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,S),p.fromBufferAttribute(s,w),l.sub(c),d.sub(c),g.sub(f),p.sub(f);let C=1/(g.x*p.y-p.x*g.y);isFinite(C)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(d,-g.y).multiplyScalar(C),x.copy(d).multiplyScalar(g.x).addScaledVector(l,-p.x).multiplyScalar(C),a[T].add(m),a[S].add(m),a[w].add(m),h[T].add(x),h[S].add(x),h[w].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,S=b.length;T<S;++T){let w=b[T],C=w.start,I=w.count;for(let D=C,U=C+I;D<U;D+=3)u(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new z,M=new z,v=new z,E=new z;function _(T){v.fromBufferAttribute(r,T),E.copy(v);let S=a[T];y.copy(S),y.sub(v.multiplyScalar(v.dot(S))).normalize(),M.crossVectors(E,S);let C=M.dot(h[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,C)}for(let T=0,S=b.length;T<S;++T){let w=b[T],C=w.start,I=w.count;for(let D=C,U=C+I;D<U;D+=3)_(t.getX(D+0)),_(t.getX(D+1)),_(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);let r=new z,s=new z,o=new z,a=new z,h=new z,c=new z,l=new z,d=new z;if(t)for(let f=0,g=t.count;f<g;f+=3){let p=t.getX(f+0),m=t.getX(f+1),x=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),l.subVectors(o,s),d.subVectors(r,s),l.cross(d),a.fromBufferAttribute(i,p),h.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),a.add(l),h.add(l),c.add(l),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,h.x,h.y,h.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),l.subVectors(o,s),d.subVectors(r,s),l.cross(d),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,h){let c=a.array,l=a.itemSize,d=a.normalized,f=new c.constructor(h.length*l),g=0,p=0;for(let m=0,x=h.length;m<x;m++){a.isInterleavedBufferAttribute?g=h[m]*a.data.stride+a.offset:g=h[m]*l;for(let u=0;u<l;u++)f[p++]=c[g++]}return new In(f,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let h=r[a],c=t(h,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let h=[],c=s[a];for(let l=0,d=c.length;l<d;l++){let f=c[l],g=t(f,i);h.push(g)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let c=i[h];t.data.attributes[h]=c.toJSON(t.data)}let r={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let d=0,f=c.length;d<f;d++){let g=c[d];l.push(g.toJSON(t.data))}l.length>0&&(r[h]=l,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let l=r[c];this.setAttribute(c,l.clone(e))}let s=t.morphAttributes;for(let c in s){let l=[],d=s[c];for(let f=0,g=d.length;f<g;f++)l.push(d[f].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,l=o.length;c<l;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gd=new Le,Sr=new La,Hc=new Cr,xd=new z,Gc=new z,Wc=new z,Xc=new z,e0=new z,qc=new z,bd=new z,Yc=new z,hn=class extends si{constructor(t=new Ve,e=new Rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){qc.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let l=a[h],d=s[h];l!==0&&(e0.fromBufferAttribute(d,t),o?qc.addScaledVector(e0,l):qc.addScaledVector(e0.sub(e),l))}e.add(qc)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hc.copy(i.boundingSphere),Hc.applyMatrix4(s),Sr.copy(t.ray).recast(t.near),!(Hc.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(Hc,xd)===null||Sr.origin.distanceToSquared(xd)>(t.far-t.near)**2))&&(gd.copy(s).invert(),Sr.copy(t.ray).applyMatrix4(gd),!(i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Sr)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,h=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,d=s.attributes.normal,f=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let x=f[p],u=o[x.materialIndex],b=Math.max(x.start,g.start),y=Math.min(a.count,Math.min(x.start+x.count,g.start+g.count));for(let M=b,v=y;M<v;M+=3){let E=a.getX(M),_=a.getX(M+1),T=a.getX(M+2);r=Zc(this,u,t,i,c,l,d,E,_,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let p=Math.max(0,g.start),m=Math.min(a.count,g.start+g.count);for(let x=p,u=m;x<u;x+=3){let b=a.getX(x),y=a.getX(x+1),M=a.getX(x+2);r=Zc(this,o,t,i,c,l,d,b,y,M),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let x=f[p],u=o[x.materialIndex],b=Math.max(x.start,g.start),y=Math.min(h.count,Math.min(x.start+x.count,g.start+g.count));for(let M=b,v=y;M<v;M+=3){let E=M,_=M+1,T=M+2;r=Zc(this,u,t,i,c,l,d,E,_,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let p=Math.max(0,g.start),m=Math.min(h.count,g.start+g.count);for(let x=p,u=m;x<u;x+=3){let b=x,y=x+1,M=x+2;r=Zc(this,o,t,i,c,l,d,b,y,M),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};function h1(n,t,e,i,r,s,o,a){let h;if(t.side===En?h=i.intersectTriangle(o,s,r,!0,a):h=i.intersectTriangle(r,s,o,t.side===xs,a),h===null)return null;Yc.copy(a),Yc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Yc);return c<e.near||c>e.far?null:{distance:c,point:Yc.clone(),object:n}}function Zc(n,t,e,i,r,s,o,a,h,c){n.getVertexPosition(a,Gc),n.getVertexPosition(h,Wc),n.getVertexPosition(c,Xc);let l=h1(n,t,e,i,Gc,Wc,Xc,bd);if(l){let d=new z;Gs.getBarycoord(bd,Gc,Wc,Xc,d),r&&(l.uv=Gs.getInterpolatedAttribute(r,a,h,c,d,new se)),s&&(l.uv1=Gs.getInterpolatedAttribute(s,a,h,c,d,new se)),o&&(l.normal=Gs.getInterpolatedAttribute(o,a,h,c,d,new z),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:h,c,normal:new z,materialIndex:0};Gs.getNormal(Gc,Wc,Xc,f.normal),l.face=f,l.barycoord=d}return l}var Ks=class n extends Ve{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let h=[],c=[],l=[],d=[],f=0,g=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,r,o,2),p("x","z","y",1,-1,t,i,-e,r,o,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(h),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(d,2));function p(m,x,u,b,y,M,v,E,_,T,S){let w=M/_,C=v/T,I=M/2,D=v/2,U=E/2,H=_+1,B=T+1,tt=0,W=0,ot=new z;for(let ft=0;ft<B;ft++){let bt=ft*C-D;for(let qt=0;qt<H;qt++){let Wt=qt*w-I;ot[m]=Wt*b,ot[x]=bt*y,ot[u]=U,c.push(ot.x,ot.y,ot.z),ot[m]=0,ot[x]=0,ot[u]=E>0?1:-1,l.push(ot.x,ot.y,ot.z),d.push(qt/_),d.push(1-ft/T),tt+=1}}for(let ft=0;ft<T;ft++)for(let bt=0;bt<_;bt++){let qt=f+bt+H*ft,Wt=f+bt+H*(ft+1),me=f+(bt+1)+H*(ft+1),re=f+(bt+1)+H*ft;h.push(qt,Wt,re),h.push(Wt,me,re),W+=6}a.addGroup(g,W,S),g+=W,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Ln(n){let t={};for(let e=0;e<n.length;e++){let i=Fr(n[e]);for(let r in i)t[r]=i[r]}return t}function u1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function A0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var gp={clone:Fr,merge:Ln},f1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends Zs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f1,this.fragmentShader=d1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=u1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},za=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hs=new z,yd=new se,_d=new se,ln=class extends za{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rl*2*Math.atan(Math.tan(Uu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,e){return this.getViewBounds(t,yd,_d),e.subVectors(_d,yd)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uu*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/h,e-=o.offsetY*i/c,r*=o.width/h,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_o=-90,vo=1,ll=class extends si{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ln(_o,vo,t,e);r.layers=this.layers,this.add(r);let s=new ln(_o,vo,t,e);s.layers=this.layers,this.add(s);let o=new ln(_o,vo,t,e);o.layers=this.layers,this.add(o);let a=new ln(_o,vo,t,e);a.layers=this.layers,this.add(a);let h=new ln(_o,vo,t,e);h.layers=this.layers,this.add(h);let c=new ln(_o,vo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,h]=e;for(let c of e)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,h,c,l]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,h),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,r),t.render(e,l),t.setRenderTarget(d,f,g),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Fa=class extends Fn{constructor(t=[],e=Nr,i,r,s,o,a,h,c,l){super(t,e,i,r,s,o,a,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hl=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Fa(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ks(5,5,5),s=new ye({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:_s});s.uniforms.tEquirect.value=e;let o=new hn(r,s),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=ii),new ll(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Ie=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},p1={type:"move"},Ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let x=e.getJointPose(m,i),u=this._getHandJoint(c,m);x!==null&&(u.matrix.fromArray(x.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=x.radius),u.visible=x!==null}let l=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=l.position.distanceTo(d.position),g=.02,p=.005;c.inputState.pinching&&f>g+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p1)))}return a!==null&&(a.visible=r!==null),h!==null&&(h.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Pr=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ul=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sl,this.updateRanges=[],this.version=0,this.uuid=Xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zn=new z,Js=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new In(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Oa=class extends Fn{constructor(t=null,e=1,i=1,r,s,o,a,h,c=Xn,l=Xn,d,f){super(null,o,a,h,c,l,r,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var n0=new z,m1=new z,g1=new Yt,Yi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=n0.subVectors(i,e).cross(m1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(n0),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||g1.getNormalMatrix(t),r=this.coplanarPoint(n0).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wr=new Cr,x1=new se(.5,.5),Kc=new z,ka=class{constructor(t=new Yi,e=new Yi,i=new Yi,r=new Yi,s=new Yi,o=new Yi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],h=s[2],c=s[3],l=s[4],d=s[5],f=s[6],g=s[7],p=s[8],m=s[9],x=s[10],u=s[11],b=s[12],y=s[13],M=s[14],v=s[15];if(r[0].setComponents(c-o,g-l,u-p,v-b).normalize(),r[1].setComponents(c+o,g+l,u+p,v+b).normalize(),r[2].setComponents(c+a,g+d,u+m,v+y).normalize(),r[3].setComponents(c-a,g-d,u-m,v-y).normalize(),i)r[4].setComponents(h,f,x,M).normalize(),r[5].setComponents(c-h,g-f,u-x,v-M).normalize();else if(r[4].setComponents(c-h,g-f,u-x,v-M).normalize(),e===Di)r[5].setComponents(c+h,g+f,u+x,v+M).normalize();else if(e===Ra)r[5].setComponents(h,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){wr.center.set(0,0,0);let e=x1.distanceTo(t.center);return wr.radius=.7071067811865476+e,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Kc.x=r.normal.x>0?t.max.x:t.min.x,Kc.y=r.normal.y>0?t.max.y:t.min.y,Kc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Kc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Co=class extends Zs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fl=new z,dl=new z,vd=new Le,Ea=new La,Jc=new Cr,i0=new z,Md=new z,pl=class extends si{constructor(t=new Ve,e=new Co){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)fl.fromBufferAttribute(e,r-1),dl.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=fl.distanceTo(dl);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(r),Jc.radius+=s,t.ray.intersectsSphere(Jc)===!1)return;vd.copy(r).invert(),Ea.copy(t.ray).applyMatrix4(vd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=this.isLineSegments?2:1,l=i.index,f=i.attributes.position;if(l!==null){let g=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=g,x=p-1;m<x;m+=c){let u=l.getX(m),b=l.getX(m+1),y=$c(this,t,Ea,h,u,b,m);y&&e.push(y)}if(this.isLineLoop){let m=l.getX(p-1),x=l.getX(g),u=$c(this,t,Ea,h,m,x,p-1);u&&e.push(u)}}else{let g=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=g,x=p-1;m<x;m+=c){let u=$c(this,t,Ea,h,m,m+1,m);u&&e.push(u)}if(this.isLineLoop){let m=$c(this,t,Ea,h,p-1,g,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function $c(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(fl.fromBufferAttribute(a,r),dl.fromBufferAttribute(a,s),e.distanceSqToSegment(fl,dl,i0,Md)>i)return;i0.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(i0);if(!(c<t.near||c>t.far))return{distance:c,point:Md.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Sd=new z,wd=new z,Ir=class extends pl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)Sd.fromBufferAttribute(e,r),wd.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Sd.distanceTo(wd);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qe=class extends Fn{constructor(t,e,i,r,s,o,a,h,c){super(t,e,i,r,s,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ba=class extends Fn{constructor(t,e,i=tr,r,s,o,a=Xn,h=Xn,c,l=wo,d=1){if(l!==wo&&l!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,r,s,o,a,h,l,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Eo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Va=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Lr=class n extends Ve{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:h};let c=this;r=Math.floor(r),s=Math.floor(s);let l=[],d=[],f=[],g=[],p=0,m=[],x=i/2,u=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(g,2));function b(){let M=new z,v=new z,E=0,_=(e-t)/i;for(let T=0;T<=s;T++){let S=[],w=T/s,C=w*(e-t)+t;for(let I=0;I<=r;I++){let D=I/r,U=D*h+a,H=Math.sin(U),B=Math.cos(U);v.x=C*H,v.y=-w*i+x,v.z=C*B,d.push(v.x,v.y,v.z),M.set(H,_,B).normalize(),f.push(M.x,M.y,M.z),g.push(D,1-w),S.push(p++)}m.push(S)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){let w=m[S][T],C=m[S+1][T],I=m[S+1][T+1],D=m[S][T+1];(t>0||S!==0)&&(l.push(w,C,D),E+=3),(e>0||S!==s-1)&&(l.push(C,I,D),E+=3)}c.addGroup(u,E,0),u+=E}function y(M){let v=p,E=new se,_=new z,T=0,S=M===!0?t:e,w=M===!0?1:-1;for(let I=1;I<=r;I++)d.push(0,x*w,0),f.push(0,w,0),g.push(.5,.5),p++;let C=p;for(let I=0;I<=r;I++){let U=I/r*h+a,H=Math.cos(U),B=Math.sin(U);_.x=S*B,_.y=x*w,_.z=S*H,d.push(_.x,_.y,_.z),f.push(0,w,0),E.x=H*.5+.5,E.y=B*.5*w+.5,g.push(E.x,E.y),p++}for(let I=0;I<r;I++){let D=v+I,U=C+I;M===!0?l.push(U,U+1,D):l.push(U+1,U,D),T+=3}c.addGroup(u,T,M===!0?1:2),u+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ml=class n extends Ve{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),l(),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(s.slice(),3)),this.setAttribute("uv",new ee(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new z,M=new z,v=new z;for(let E=0;E<e.length;E+=3)g(e[E+0],y),g(e[E+1],M),g(e[E+2],v),h(y,M,v,b)}function h(b,y,M,v){let E=v+1,_=[];for(let T=0;T<=E;T++){_[T]=[];let S=b.clone().lerp(M,T/E),w=y.clone().lerp(M,T/E),C=E-T;for(let I=0;I<=C;I++)I===0&&T===E?_[T][I]=S:_[T][I]=S.clone().lerp(w,I/C)}for(let T=0;T<E;T++)for(let S=0;S<2*(E-T)-1;S++){let w=Math.floor(S/2);S%2===0?(f(_[T][w+1]),f(_[T+1][w]),f(_[T][w])):(f(_[T][w+1]),f(_[T+1][w+1]),f(_[T+1][w]))}}function c(b){let y=new z;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(b),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function l(){let b=new z;for(let y=0;y<s.length;y+=3){b.x=s[y+0],b.y=s[y+1],b.z=s[y+2];let M=x(b)/2/Math.PI+.5,v=u(b)/Math.PI+.5;o.push(M,1-v)}p(),d()}function d(){for(let b=0;b<o.length;b+=6){let y=o[b+0],M=o[b+2],v=o[b+4],E=Math.max(y,M,v),_=Math.min(y,M,v);E>.9&&_<.1&&(y<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),v<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function g(b,y){let M=b*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){let b=new z,y=new z,M=new z,v=new z,E=new se,_=new se,T=new se;for(let S=0,w=0;S<s.length;S+=9,w+=6){b.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),M.set(s[S+6],s[S+7],s[S+8]),E.set(o[w+0],o[w+1]),_.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),v.copy(b).add(y).add(M).divideScalar(3);let C=x(v);m(E,w+0,b,C),m(_,w+2,y,C),m(T,w+4,M,C)}}function m(b,y,M,v){v<0&&b.x===1&&(o[y]=b.x-1),M.x===0&&M.z===0&&(o[y]=v/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function u(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Ha=class n extends ml{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ri=class n extends Ve{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),h=Math.floor(r),c=a+1,l=h+1,d=t/a,f=e/h,g=[],p=[],m=[],x=[];for(let u=0;u<l;u++){let b=u*f-o;for(let y=0;y<c;y++){let M=y*d-s;p.push(M,-b,0),m.push(0,0,1),x.push(y/a),x.push(1-u/h)}}for(let u=0;u<h;u++)for(let b=0;b<a;b++){let y=b+c*u,M=b+c*(u+1),v=b+1+c*(u+1),E=b+1+c*u;g.push(y,M,E),g.push(M,v,E)}this.setIndex(g),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(m,3)),this.setAttribute("uv",new ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ga=class n extends Ve{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],h=[],c=[],l=[],d=t,f=(e-t)/r,g=new z,p=new se;for(let m=0;m<=r;m++){for(let x=0;x<=i;x++){let u=s+x/i*o;g.x=d*Math.cos(u),g.y=d*Math.sin(u),h.push(g.x,g.y,g.z),c.push(0,0,1),p.x=(g.x/e+1)/2,p.y=(g.y/e+1)/2,l.push(p.x,p.y)}d+=f}for(let m=0;m<r;m++){let x=m*(i+1);for(let u=0;u<i;u++){let b=u+x,y=b,M=b+i+1,v=b+i+2,E=b+1;a.push(y,M,E),a.push(M,v,E)}}this.setIndex(a),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ro=class n extends Ve{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(o+a,Math.PI),c=0,l=[],d=new z,f=new z,g=[],p=[],m=[],x=[];for(let u=0;u<=i;u++){let b=[],y=u/i,M=0;u===0&&o===0?M=.5/e:u===i&&h===Math.PI&&(M=-.5/e);for(let v=0;v<=e;v++){let E=v/e;d.x=-t*Math.cos(r+E*s)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(r+E*s)*Math.sin(o+y*a),p.push(d.x,d.y,d.z),f.copy(d).normalize(),m.push(f.x,f.y,f.z),x.push(E+M,1-y),b.push(c++)}l.push(b)}for(let u=0;u<i;u++)for(let b=0;b<e;b++){let y=l[u][b+1],M=l[u][b],v=l[u+1][b],E=l[u+1][b+1];(u!==0||o>0)&&g.push(y,M,E),(u!==i-1||h<Math.PI)&&g.push(M,v,E)}this.setIndex(g),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(m,3)),this.setAttribute("uv",new ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $s=class n extends Ve{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],h=[],c=[],l=new z,d=new z,f=new z;for(let g=0;g<=i;g++)for(let p=0;p<=r;p++){let m=p/r*s,x=g/i*Math.PI*2;d.x=(t+e*Math.cos(x))*Math.cos(m),d.y=(t+e*Math.cos(x))*Math.sin(m),d.z=e*Math.sin(x),a.push(d.x,d.y,d.z),l.x=t*Math.cos(m),l.y=t*Math.sin(m),f.subVectors(d,l).normalize(),h.push(f.x,f.y,f.z),c.push(p/r),c.push(g/i)}for(let g=1;g<=i;g++)for(let p=1;p<=r;p++){let m=(r+1)*g+p-1,x=(r+1)*(g-1)+p-1,u=(r+1)*(g-1)+p,b=(r+1)*g+p;o.push(m,x,b),o.push(x,u,b)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var gl=class extends Zs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xl=class extends Zs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function jc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function b1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Dr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let h=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends Dr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:s0,endingEnd:s0}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],h=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case r0:s=t,a=2*e-i;break;case o0:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(h===void 0)switch(this.getSettings_().endingEnd){case r0:o=t,h=2*i-e;break;case o0:o=1,h=i+r[1]-r[0];break;default:o=t-1,h=e}let c=(i-e)*.5,l=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(h-i),this._offsetPrev=s*l,this._offsetNext=o*l}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,l=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,g=this._weightNext,p=(i-e)/(r-e),m=p*p,x=m*p,u=-f*x+2*f*m-f*p,b=(1+f)*x+(-1.5-2*f)*m+(-.5+f)*p+1,y=(-1-g)*x+(1.5+g)*m+.5*p,M=g*x-g*m;for(let v=0;v!==a;++v)s[v]=u*o[l+v]+b*o[c+v]+y*o[h+v]+M*o[d+v];return s}},yl=class extends Dr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,l=(i-e)/(r-e),d=1-l;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[h+f]*l;return s}},_l=class extends Dr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},oi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jc(e,this.TimeBufferType),this.values=jc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:jc(t.times,Array),values:jc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Aa:e=this.InterpolantFactoryMethodDiscrete;break;case il:e=this.InterpolantFactoryMethodLinear;break;case Qc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let h=i[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(r!==void 0&&b1(r))for(let a=0,h=r.length;a!==h;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Qc,s=t.length-1,o=1;for(let a=1;a<s;++a){let h=!1,c=t[a],l=t[a+1];if(c!==l&&(a!==1||c!==t[0]))if(r)h=!0;else{let d=a*i,f=d-i,g=d+i;for(let p=0;p!==i;++p){let m=e[d+p];if(m!==e[f+p]||m!==e[g+p]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let d=a*i,f=o*i;for(let g=0;g!==i;++g)e[f+g]=e[d+g]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,h=o*i,c=0;c!==i;++c)e[h+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=il;var js=class extends oi{constructor(t,e,i){super(t,e,i)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Aa;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends oi{constructor(t,e,i,r){super(t,e,i,r)}};vl.prototype.ValueTypeName="color";var Ml=class extends oi{constructor(t,e,i,r){super(t,e,i,r)}};Ml.prototype.ValueTypeName="number";var Sl=class extends Dr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(i-e)/(r-e),c=t*a;for(let l=c+a;c!==l;c+=4)Ui.slerpFlat(s,0,o,c-a,o,c,h);return s}},Wa=class extends oi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends oi{constructor(t,e,i){super(t,e,i)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Aa;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends oi{constructor(t,e,i,r){super(t,e,i,r)}};wl.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(l){a++,s===!1&&r.onStart!==void 0&&r.onStart(l,o,a),s=!0},this.itemEnd=function(l){o++,r.onProgress!==void 0&&r.onProgress(l,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,d){return c.push(l,d),this},this.removeHandler=function(l){let d=c.indexOf(l);return d!==-1&&c.splice(d,2),this},this.getHandler=function(l){for(let d=0,f=c.length;d<f;d+=2){let g=c[d],p=c[d+1];if(g.global&&(g.lastIndex=0),g.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xp=new Tl,El=class{constructor(t){this.manager=t!==void 0?t:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";var Al=class extends za{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,h=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=l*this.view.offsetY,h=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Xa=class extends Ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Cl=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var C0="\\[\\]\\.:\\/",y1=new RegExp("["+C0+"]","g"),R0="[^"+C0+"]",_1="[^"+C0.replace("\\.","")+"]",v1=/((?:WC+[\/:])*)/.source.replace("WC",R0),M1=/(WCOD+)?/.source.replace("WCOD",_1),S1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",R0),w1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",R0),T1=new RegExp("^"+v1+M1+S1+w1+"$"),E1=["material","materials","bones","map"],c0=class{constructor(t,e,i){let r=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(y1,"")}static parseTrackName(t){let e=T1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);E1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let h=i(a.children);if(h)return h}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=c0;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v_=new Float32Array(1);var qa=class extends ul{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};function P0(n,t,e,i){let r=A1(i);switch(e){case y0:return n*t;case v0:return n*t/r.components*r.byteLength;case Hl:return n*t/r.components*r.byteLength;case M0:return n*t*2/r.components*r.byteLength;case Gl:return n*t*2/r.components*r.byteLength;case _0:return n*t*3/r.components*r.byteLength;case bi:return n*t*4/r.components*r.byteLength;case Wl:return n*t*4/r.components*r.byteLength;case Ka:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $a:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:case Zl:return Math.max(n,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(n,8)*Math.max(t,8)/2;case Kl:case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ih:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ch:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fh:case dh:case ph:return Math.ceil(n/4)*Math.ceil(t/4)*16;case mh:case gh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xh:case bh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A1(n){switch(n){case ji:case m0:return{byteLength:1,components:1};case Po:case g0:case Io:return{byteLength:2,components:1};case Bl:case Vl:return{byteLength:2,components:4};case tr:case kl:case Qi:return{byteLength:4,components:1};case x0:case b0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vp(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function R1(n){let t=new WeakMap;function e(a,h){let c=a.array,l=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(h,f),n.bufferData(h,c,l),a.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,h,c){let l=h.array,d=h.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,l);else{d.sort((g,p)=>g.start-p.start);let f=0;for(let g=1;g<d.length;g++){let p=d[f],m=d[g];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,p=d.length;g<p;g++){let m=d[g];n.bufferSubData(c,m.start*l.BYTES_PER_ELEMENT,l,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(n.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,h),c.version=a.version}}return{get:r,remove:s,update:o}}var P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I1=`#ifdef USE_ALPHAHASH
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
#endif`,L1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z1=`#ifdef USE_AOMAP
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
#endif`,F1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O1=`#ifdef USE_BATCHING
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
#endif`,k1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G1=`#ifdef USE_IRIDESCENCE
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
#endif`,W1=`#ifdef USE_BUMPMAP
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q1=`#define PI 3.141592653589793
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
} // validated`,tg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Cg=`struct PhysicalMaterial {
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
}`,Rg=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p2=`float getShadowMask() {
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
}`,m2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g2=`#ifdef USE_SKINNING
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
#endif`,x2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b2=`#ifdef USE_SKINNING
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
#endif`,y2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P2=`uniform sampler2D t2D;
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
}`,I2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N2=`#include <common>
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
}`,z2=`#if DEPTH_PACKING == 3200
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
}`,F2=`#define DISTANCE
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
}`,O2=`#define DISTANCE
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
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`uniform float scale;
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
}`,H2=`uniform vec3 diffuse;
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
}`,G2=`#include <common>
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
}`,W2=`uniform vec3 diffuse;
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
}`,X2=`#define LAMBERT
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
}`,q2=`#define LAMBERT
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
}`,Y2=`#define MATCAP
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
}`,Z2=`#define MATCAP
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
}`,K2=`#define NORMAL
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
}`,J2=`#define NORMAL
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
}`,$2=`#define PHONG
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
}`,j2=`#define PHONG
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
}`,Q2=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 color;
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
}`,ax=`uniform float rotation;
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
}`,cx=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:P1,alphahash_pars_fragment:I1,alphamap_fragment:L1,alphamap_pars_fragment:D1,alphatest_fragment:U1,alphatest_pars_fragment:N1,aomap_fragment:z1,aomap_pars_fragment:F1,batching_pars_vertex:O1,batching_vertex:k1,begin_vertex:B1,beginnormal_vertex:V1,bsdfs:H1,iridescence_fragment:G1,bumpmap_pars_fragment:W1,clipping_planes_fragment:X1,clipping_planes_pars_fragment:q1,clipping_planes_pars_vertex:Y1,clipping_planes_vertex:Z1,color_fragment:K1,color_pars_fragment:J1,color_pars_vertex:$1,color_vertex:j1,common:Q1,cube_uv_reflection_fragment:tg,defaultnormal_vertex:eg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:og,colorspace_pars_fragment:ag,envmap_fragment:cg,envmap_common_pars_fragment:lg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Mg,envmap_vertex:fg,fog_vertex:dg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:bg,lights_lambert_fragment:yg,lights_lambert_pars_fragment:_g,lights_pars_begin:vg,lights_toon_fragment:Sg,lights_toon_pars_fragment:wg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Eg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Cg,lights_fragment_begin:Rg,lights_fragment_maps:Pg,lights_fragment_end:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Ng,map_fragment:zg,map_pars_fragment:Fg,map_particle_fragment:Og,map_particle_pars_fragment:kg,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:Yg,normal_fragment_maps:Zg,normal_pars_fragment:Kg,normal_pars_vertex:Jg,normal_vertex:$g,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:t2,clearcoat_pars_fragment:e2,iridescence_pars_fragment:n2,opaque_fragment:i2,packing:s2,premultiplied_alpha_fragment:r2,project_vertex:o2,dithering_fragment:a2,dithering_pars_fragment:c2,roughnessmap_fragment:l2,roughnessmap_pars_fragment:h2,shadowmap_pars_fragment:u2,shadowmap_pars_vertex:f2,shadowmap_vertex:d2,shadowmask_pars_fragment:p2,skinbase_vertex:m2,skinning_pars_vertex:g2,skinning_vertex:x2,skinnormal_vertex:b2,specularmap_fragment:y2,specularmap_pars_fragment:_2,tonemapping_fragment:v2,tonemapping_pars_fragment:M2,transmission_fragment:S2,transmission_pars_fragment:w2,uv_pars_fragment:T2,uv_pars_vertex:E2,uv_vertex:A2,worldpos_vertex:C2,background_vert:R2,background_frag:P2,backgroundCube_vert:I2,backgroundCube_frag:L2,cube_vert:D2,cube_frag:U2,depth_vert:N2,depth_frag:z2,distanceRGBA_vert:F2,distanceRGBA_frag:O2,equirect_vert:k2,equirect_frag:B2,linedashed_vert:V2,linedashed_frag:H2,meshbasic_vert:G2,meshbasic_frag:W2,meshlambert_vert:X2,meshlambert_frag:q2,meshmatcap_vert:Y2,meshmatcap_frag:Z2,meshnormal_vert:K2,meshnormal_frag:J2,meshphong_vert:$2,meshphong_frag:j2,meshphysical_vert:Q2,meshphysical_frag:tx,meshtoon_vert:ex,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ox,sprite_vert:ax,sprite_frag:cx},dt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},ts={basic:{uniforms:Ln([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ln([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new he(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ln([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ln([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ln([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new he(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ln([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ln([dt.points,dt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ln([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ln([dt.common,dt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ln([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ln([dt.sprite,dt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ln([dt.common,dt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ln([dt.lights,dt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ts.physical={uniforms:Ln([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var yh={r:0,b:0,g:0},Or=new xi,lx=new Le;function hx(n,t,e,i,r,s,o){let a=new he(0),h=s===!0?0:1,c,l,d=null,f=0,g=null;function p(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function m(y){let M=!1,v=p(y);v===null?u(a,h):v&&v.isColor&&(u(v,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,M){let v=p(M);v&&(v.isCubeTexture||v.mapping===Ya)?(l===void 0&&(l=new hn(new Ks(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Fr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,_,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),Or.copy(M.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(Or)),l.material.toneMapped=oe.getTransfer(v.colorSpace)!==be,(d!==v||f!==v.version||g!==n.toneMapping)&&(l.material.needsUpdate=!0,d=v,f=v.version,g=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new hn(new ri(2,2),new ye({name:"BackgroundMaterial",uniforms:Fr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=oe.getTransfer(v.colorSpace)!==be,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,f=v.version,g=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function u(y,M){y.getRGB(yh,A0(n)),i.buffers.color.setClear(yh.r,yh.g,yh.b,M,o)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),h=M,u(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,u(a,h)},render:m,addToRenderList:x,dispose:b}}function ux(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(w,C,I,D,U){let H=!1,B=d(D,I,C);s!==B&&(s=B,c(s.object)),H=g(w,D,I,U),H&&p(w,D,I,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(w,C,I,D),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function h(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function l(w){return n.deleteVertexArray(w)}function d(w,C,I){let D=I.wireframe===!0,U=i[w.id];U===void 0&&(U={},i[w.id]=U);let H=U[C.id];H===void 0&&(H={},U[C.id]=H);let B=H[D];return B===void 0&&(B=f(h()),H[D]=B),B}function f(w){let C=[],I=[],D=[];for(let U=0;U<e;U++)C[U]=0,I[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:D,object:w,attributes:{},index:null}}function g(w,C,I,D){let U=s.attributes,H=C.attributes,B=0,tt=I.getAttributes();for(let W in tt)if(tt[W].location>=0){let ft=U[W],bt=H[W];if(bt===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(bt=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(bt=w.instanceColor)),ft===void 0||ft.attribute!==bt||bt&&ft.data!==bt.data)return!0;B++}return s.attributesNum!==B||s.index!==D}function p(w,C,I,D){let U={},H=C.attributes,B=0,tt=I.getAttributes();for(let W in tt)if(tt[W].location>=0){let ft=H[W];ft===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(ft=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(ft=w.instanceColor));let bt={};bt.attribute=ft,ft&&ft.data&&(bt.data=ft.data),U[W]=bt,B++}s.attributes=U,s.attributesNum=B,s.index=D}function m(){let w=s.newAttributes;for(let C=0,I=w.length;C<I;C++)w[C]=0}function x(w){u(w,0)}function u(w,C){let I=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;I[w]=1,D[w]===0&&(n.enableVertexAttribArray(w),D[w]=1),U[w]!==C&&(n.vertexAttribDivisor(w,C),U[w]=C)}function b(){let w=s.newAttributes,C=s.enabledAttributes;for(let I=0,D=C.length;I<D;I++)C[I]!==w[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function y(w,C,I,D,U,H,B){B===!0?n.vertexAttribIPointer(w,C,I,U,H):n.vertexAttribPointer(w,C,I,D,U,H)}function M(w,C,I,D){m();let U=D.attributes,H=I.getAttributes(),B=C.defaultAttributeValues;for(let tt in H){let W=H[tt];if(W.location>=0){let ot=U[tt];if(ot===void 0&&(tt==="instanceMatrix"&&w.instanceMatrix&&(ot=w.instanceMatrix),tt==="instanceColor"&&w.instanceColor&&(ot=w.instanceColor)),ot!==void 0){let ft=ot.normalized,bt=ot.itemSize,qt=t.get(ot);if(qt===void 0)continue;let Wt=qt.buffer,me=qt.type,re=qt.bytesPerElement,$=me===n.INT||me===n.UNSIGNED_INT||ot.gpuType===kl;if(ot.isInterleavedBufferAttribute){let nt=ot.data,k=nt.stride,G=ot.offset;if(nt.isInstancedInterleavedBuffer){for(let ut=0;ut<W.locationSize;ut++)u(W.location+ut,nt.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ut=0;ut<W.locationSize;ut++)x(W.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Wt);for(let ut=0;ut<W.locationSize;ut++)y(W.location+ut,bt/W.locationSize,me,ft,k*re,(G+bt/W.locationSize*ut)*re,$)}else{if(ot.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)u(W.location+nt,ot.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let nt=0;nt<W.locationSize;nt++)x(W.location+nt);n.bindBuffer(n.ARRAY_BUFFER,Wt);for(let nt=0;nt<W.locationSize;nt++)y(W.location+nt,bt/W.locationSize,me,ft,bt*re,bt/W.locationSize*nt*re,$)}}else if(B!==void 0){let ft=B[tt];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(W.location,ft);break;case 3:n.vertexAttrib3fv(W.location,ft);break;case 4:n.vertexAttrib4fv(W.location,ft);break;default:n.vertexAttrib1fv(W.location,ft)}}}}b()}function v(){T();for(let w in i){let C=i[w];for(let I in C){let D=C[I];for(let U in D)l(D[U].object),delete D[U];delete C[I]}delete i[w]}}function E(w){if(i[w.id]===void 0)return;let C=i[w.id];for(let I in C){let D=C[I];for(let U in D)l(D[U].object),delete D[U];delete C[I]}delete i[w.id]}function _(w){for(let C in i){let I=i[C];if(I[w.id]===void 0)continue;let D=I[w.id];for(let U in D)l(D[U].object),delete D[U];delete I[w.id]}}function T(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfProgram:_,initAttributes:m,enableAttribute:x,disableUnusedAttributes:b}}function fx(n,t,e){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),e.update(l,i,d))}function a(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let g=0;for(let p=0;p<d;p++)g+=l[p];e.update(g,i,1)}function h(c,l,d,f){if(d===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<c.length;p++)o(c[p],l[p],f[p]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,l,0,f,0,d);let p=0;for(let m=0;m<d;m++)p+=l[m]*f[m];e.update(p,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function dx(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==bi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===Io&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ji&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==Qi&&!T)}function h(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=p>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:x,maxAttributes:u,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:v,maxSamples:E}}function px(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Yi,a=new Yt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let g=d.length!==0||f||i!==0||r;return r=f,i=d.length,g},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=l(d,f,0)},this.setState=function(d,f,g){let p=d.clippingPlanes,m=d.clipIntersection,x=d.clipShadows,u=n.get(d);if(!r||p===null||p.length===0||s&&!x)s?l(null):c();else{let b=s?0:i,y=b*4,M=u.clippingState||null;h.value=M,M=l(p,f,y,g);for(let v=0;v!==y;++v)M[v]=e[v];u.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=b}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(d,f,g,p){let m=d!==null?d.length:0,x=null;if(m!==0){if(x=h.value,p!==!0||x===null){let u=g+m*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<u)&&(x=new Float32Array(u));for(let y=0,M=g;y!==m;++y,M+=4)o.copy(d[y]).applyMatrix4(b,a),o.normal.toArray(x,M),x[M+3]=o.constant}h.value=x,h.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}function mx(n){let t=new WeakMap;function e(o,a){return a===zl?o.mapping=Nr:a===Fl&&(o.mapping=zr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===zl||a===Fl)if(t.has(o)){let h=t.get(o).texture;return e(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let c=new hl(h.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let h=t.get(a);h!==void 0&&(t.delete(a),h.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var No=4,bp=[.125,.215,.35,.446,.526,.582],Vr=20,I0=new Al,yp=new he,L0=null,D0=0,U0=0,N0=!1,Br=(1+Math.sqrt(5))/2,Uo=1/Br,_p=[new z(-Br,Uo,0),new z(Br,Uo,0),new z(-Uo,0,Br),new z(Uo,0,Br),new z(0,Br,-Uo),new z(0,Br,Uo),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],gx=new z,Mh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=gx}=s;L0=this._renderer.getRenderTarget(),D0=this._renderer.getActiveCubeFace(),U0=this._renderer.getActiveMipmapLevel(),N0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,r,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(L0,D0,U0),this._renderer.xr.enabled=N0,t.scissorTest=!1,_h(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nr||t.mapping===zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),L0=this._renderer.getRenderTarget(),D0=this._renderer.getActiveCubeFace(),U0=this._renderer.getActiveMipmapLevel(),N0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:Io,format:bi,colorSpace:Ar,depthBuffer:!1},r=vp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vp(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xx(s)),this._blurMaterial=bx(s,t,e)}return r}_compileMaterial(t){let e=new hn(this._lodPlanes[0],t);this._renderer.compile(e,I0)}_sceneToCubeUV(t,e,i,r,s){let h=new ln(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,g=d.toneMapping;d.getClearColor(yp),d.toneMapping=vs,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));let m=new Rr({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),x=new hn(new Ks,m),u=!1,b=t.background;b?b.isColor&&(m.color.copy(b),t.background=null,u=!0):(m.color.copy(yp),u=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(h.up.set(0,c[y],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+l[y],s.y,s.z)):M===1?(h.up.set(0,0,c[y]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+l[y],s.z)):(h.up.set(0,c[y],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+l[y]));let v=this._cubeSize;_h(r,M*v,y>2?v:0,v,v),d.setRenderTarget(r),u&&d.render(x,h),d.render(t,h)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=g,d.autoClear=f,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Nr||t.mapping===zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new hn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let h=this._cubeSize;_h(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(o,I0)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_p[(r-s-1)%_p.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,d=new hn(this._lodPlanes[r],c),f=c.uniforms,g=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Vr-1),m=s/p,x=isFinite(s)?1+Math.floor(l*m):Vr;x>Vr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Vr}`);let u=[],b=0;for(let _=0;_<Vr;++_){let T=_/m,S=Math.exp(-T*T/2);u.push(S),_===0?b+=S:_<x&&(b+=2*S)}for(let _=0;_<u.length;_++)u[_]=u[_]/b;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-i;let M=this._sizeLods[r],v=3*M*(r>y-No?r-y+No:0),E=4*(this._cubeSize-M);_h(e,v,E,3*M,2*M),h.setRenderTarget(e),h.render(d,I0)}};function xx(n){let t=[],e=[],i=[],r=n,s=n-No+1+bp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let h=1/a;o>n-No?h=bp[o-n+No-1]:o===0&&(h=0),i.push(h);let c=1/(a-2),l=-c,d=1+c,f=[l,l,d,l,d,d,l,l,d,d,l,d],g=6,p=6,m=3,x=2,u=1,b=new Float32Array(m*p*g),y=new Float32Array(x*p*g),M=new Float32Array(u*p*g);for(let E=0;E<g;E++){let _=E%3*2/3-1,T=E>2?0:-1,S=[_,T,0,_+2/3,T,0,_+2/3,T+1,0,_,T,0,_+2/3,T+1,0,_,T+1,0];b.set(S,m*p*E),y.set(f,x*p*E);let w=[E,E,E,E,E,E];M.set(w,u*p*E)}let v=new Ve;v.setAttribute("position",new In(b,m)),v.setAttribute("uv",new In(y,x)),v.setAttribute("faceIndex",new In(M,u)),t.push(v),r>No&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function vp(n,t,e){let i=new gi(n,t,e);return i.texture.mapping=Ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _h(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function bx(n,t,e){let i=new Float32Array(Vr),r=new z(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:X0(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Mp(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:X0(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Sp(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:X0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function X0(){return`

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
	`}function yx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let h=a.mapping,c=h===zl||h===Fl,l=h===Nr||h===zr;if(c||l){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Mh(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let g=a.image;return c&&g&&g.height>0||l&&g&&r(g)?(e===null&&(e=new Mh(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let h=0,c=6;for(let l=0;l<c;l++)a[l]!==void 0&&h++;return h===c}function s(a){let h=a.target;h.removeEventListener("dispose",s);let c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function _x(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&To("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function vx(n,t,e,i){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete r[f.id];let g=s.get(f);g&&(t.remove(g),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function h(d){let f=d.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER)}function c(d){let f=[],g=d.index,p=d.attributes.position,m=0;if(g!==null){let b=g.array;m=g.version;for(let y=0,M=b.length;y<M;y+=3){let v=b[y+0],E=b[y+1],_=b[y+2];f.push(v,E,E,_,_,v)}}else if(p!==void 0){let b=p.array;m=p.version;for(let y=0,M=b.length/3-1;y<M;y+=3){let v=y+0,E=y+1,_=y+2;f.push(v,E,E,_,_,v)}}else return;let x=new(E0(f)?Na:Ua)(f,1);x.version=m;let u=s.get(d);u&&t.remove(u),s.set(d,x)}function l(d){let f=s.get(d);if(f){let g=d.index;g!==null&&f.version<g.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:h,getWireframeAttribute:l}}function Mx(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function h(f,g){n.drawElements(i,g,s,f*o),e.update(g,i,1)}function c(f,g,p){p!==0&&(n.drawElementsInstanced(i,g,s,f*o,p),e.update(g,i,p))}function l(f,g,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,f,0,p);let x=0;for(let u=0;u<p;u++)x+=g[u];e.update(x,i,1)}function d(f,g,p,m){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let u=0;u<f.length;u++)c(f[u]/o,g[u],m[u]);else{x.multiDrawElementsInstancedWEBGL(i,g,0,s,f,0,m,0,p);let u=0;for(let b=0;b<p;b++)u+=g[b]*m[b];e.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function Sx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function wx(n,t,e){let i=new WeakMap,r=new qe;function s(o,a,h){let c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=l!==void 0?l.length:0,f=i.get(a);if(f===void 0||f.count!==d){let S=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;g===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let M=a.attributes.position.count*y,v=1;M>t.maxTextureSize&&(v=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*v*4*d),_=new Ia(E,M,v,d);_.type=Qi,_.needsUpdate=!0;let T=y*4;for(let w=0;w<d;w++){let C=x[w],I=u[w],D=b[w],U=M*v*4*w;for(let H=0;H<C.count;H++){let B=H*T;g===!0&&(r.fromBufferAttribute(C,H),E[U+B+0]=r.x,E[U+B+1]=r.y,E[U+B+2]=r.z,E[U+B+3]=0),p===!0&&(r.fromBufferAttribute(I,H),E[U+B+4]=r.x,E[U+B+5]=r.y,E[U+B+6]=r.z,E[U+B+7]=0),m===!0&&(r.fromBufferAttribute(D,H),E[U+B+8]=r.x,E[U+B+9]=r.y,E[U+B+10]=r.z,E[U+B+11]=D.itemSize===4?r.w:1)}}f={count:d,texture:_,size:new se(M,v)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];let p=a.morphTargetsRelative?1:1-g;h.getUniforms().setValue(n,"morphTargetBaseInfluence",p),h.getUniforms().setValue(n,"morphTargetInfluences",c)}h.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Tx(n,t,e,i){let r=new WeakMap;function s(h){let c=i.render.frame,l=h.geometry,d=t.get(h,l);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),r.get(h)!==c&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(h){let c=h.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Hp=new Fn,wp=new Ba(1,1),Gp=new Ia,Wp=new cl,Xp=new Fa,Tp=[],Ep=[],Ap=new Float32Array(16),Cp=new Float32Array(9),Rp=new Float32Array(4);function Fo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Tp[r];if(s===void 0&&(s=new Float32Array(r),Tp[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wh(n,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ex(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function Px(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;Rp.set(i),n.uniformMatrix2fv(this.addr,!1,Rp),fn(e,i)}}function Ix(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;Cp.set(i),n.uniformMatrix3fv(this.addr,!1,Cp),fn(e,i)}}function Lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;Ap.set(i),n.uniformMatrix4fv(this.addr,!1,Ap),fn(e,i)}}function Dx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function Fx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function Vx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(wp.compareFunction=S0,s=wp):s=Hp,e.setTexture2D(t||s,r)}function Hx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Wp,r)}function Gx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Xp,r)}function Wx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Gp,r)}function Xx(n){switch(n){case 5126:return Ex;case 35664:return Ax;case 35665:return Cx;case 35666:return Rx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Ux;case 35668:case 35672:return Nx;case 35669:case 35673:return zx;case 5125:return Fx;case 36294:return Ox;case 36295:return kx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}function qx(n,t){n.uniform1fv(this.addr,t)}function Yx(n,t){let e=Fo(t,this.size,2);n.uniform2fv(this.addr,e)}function Zx(n,t){let e=Fo(t,this.size,3);n.uniform3fv(this.addr,e)}function Kx(n,t){let e=Fo(t,this.size,4);n.uniform4fv(this.addr,e)}function Jx(n,t){let e=Fo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function $x(n,t){let e=Fo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jx(n,t){let e=Fo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qx(n,t){n.uniform1iv(this.addr,t)}function tb(n,t){n.uniform2iv(this.addr,t)}function eb(n,t){n.uniform3iv(this.addr,t)}function nb(n,t){n.uniform4iv(this.addr,t)}function ib(n,t){n.uniform1uiv(this.addr,t)}function sb(n,t){n.uniform2uiv(this.addr,t)}function rb(n,t){n.uniform3uiv(this.addr,t)}function ob(n,t){n.uniform4uiv(this.addr,t)}function ab(n,t,e){let i=this.cache,r=t.length,s=wh(e,r);un(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Hp,s[o])}function cb(n,t,e){let i=this.cache,r=t.length,s=wh(e,r);un(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Wp,s[o])}function lb(n,t,e){let i=this.cache,r=t.length,s=wh(e,r);un(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Xp,s[o])}function hb(n,t,e){let i=this.cache,r=t.length,s=wh(e,r);un(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Gp,s[o])}function ub(n){switch(n){case 5126:return qx;case 35664:return Yx;case 35665:return Zx;case 35666:return Kx;case 35674:return Jx;case 35675:return $x;case 35676:return jx;case 5124:case 35670:return Qx;case 35667:case 35671:return tb;case 35668:case 35672:return eb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return sb;case 36295:return rb;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return cb;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return hb}}var F0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xx(e.type)}},O0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ub(e.type)}},k0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},z0=/(\w+)(\])?(\[|\.)?/g;function Pp(n,t){n.seq.push(t),n.map[t.id]=t}function fb(n,t,e){let i=n.name,r=i.length;for(z0.lastIndex=0;;){let s=z0.exec(i),o=z0.lastIndex,a=s[1],h=s[2]==="]",c=s[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===r){Pp(e,c===void 0?new F0(a,n,t):new O0(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new k0(a),Pp(e,d)),e=d}}}var zo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);fb(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],h=i[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function Ip(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var db=37297,pb=0;function mb(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Lp=new Yt;function gb(n){oe._getMatrix(Lp,oe.workingColorSpace,n);let t=`mat3( ${Lp.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Ca:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Dp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+mb(n.getShaderSource(t),a)}else return s}function xb(n,t){let e=gb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bb(n,t){let e;switch(t){case Zd:e="Linear";break;case Kd:e="Reinhard";break;case Jd:e="Cineon";break;case $d:e="ACESFilmic";break;case Qd:e="AgX";break;case tp:e="Neutral";break;case jd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vh=new z;function yb(){oe.getLuminanceCoefficients(vh);let n=vh.x.toFixed(4),t=vh.y.toFixed(4),e=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _b(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function vb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Qa(n){return n!==""}function Up(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Np(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function B0(n){return n.replace(Sb,Tb)}var wb=new Map;function Tb(n,t){let e=jt[t];if(e===void 0){let i=wb.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return B0(e)}var Eb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zp(n){return n.replace(Eb,Ab)}function Ab(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Fp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Cb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===h0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ad?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ki&&(t="SHADOWMAP_TYPE_VSM"),t}function Rb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Nr:case zr:t="ENVMAP_TYPE_CUBE";break;case Ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pb(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case zr:t="ENVMAP_MODE_REFRACTION";break}return t}function Ib(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case d0:t="ENVMAP_BLENDING_MULTIPLY";break;case qd:t="ENVMAP_BLENDING_MIX";break;case Yd:t="ENVMAP_BLENDING_ADD";break}return t}function Lb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Db(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,h=Cb(e),c=Rb(e),l=Pb(e),d=Ib(e),f=Lb(e),g=_b(e),p=vb(s),m=r.createProgram(),x,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qa).join(`
`),x.length>0&&(x+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qa).join(`
`),u.length>0&&(u+=`
`)):(x=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),u=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vs?"#define TONE_MAPPING":"",e.toneMapping!==vs?jt.tonemapping_pars_fragment:"",e.toneMapping!==vs?bb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,xb("linearToOutputTexel",e.outputColorSpace),yb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qa).join(`
`)),o=B0(o),o=Up(o,e),o=Np(o,e),a=B0(a),a=Up(a,e),a=Np(a,e),o=zp(o),a=zp(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,u=["#define varying in",e.glslVersion===T0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===T0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=b+x+o,M=b+u+a,v=Ip(r,r.VERTEX_SHADER,y),E=Ip(r,r.FRAGMENT_SHADER,M);r.attachShader(m,v),r.attachShader(m,E),e.index0AttributeName!==void 0?r.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function _(C){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(m)||"",D=r.getShaderInfoLog(v)||"",U=r.getShaderInfoLog(E)||"",H=I.trim(),B=D.trim(),tt=U.trim(),W=!0,ot=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,v,E);else{let ft=Dp(r,v,"vertex"),bt=Dp(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+ft+`
`+bt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||tt==="")&&(ot=!1);ot&&(C.diagnostics={runnable:W,programLog:H,vertexShader:{log:B,prefix:x},fragmentShader:{log:tt,prefix:u}})}r.deleteShader(v),r.deleteShader(E),T=new zo(r,m),S=Mb(r,m)}let T;this.getUniforms=function(){return T===void 0&&_(this),T};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(m,db)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=E,this}var Ub=0,V0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new H0(t),e.set(t,i)),i}},H0=class{constructor(t){this.id=Ub++,this.code=t,this.usedTimes=0}};function Nb(n,t,e,i,r,s,o){let a=new Da,h=new V0,c=new Set,l=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures,g=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,w,C,I,D){let U=I.fog,H=D.geometry,B=S.isMeshStandardMaterial?I.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),W=tt&&tt.mapping===Ya?tt.image.height:null,ot=p[S.type];S.precision!==null&&(g=r.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));let ft=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,bt=ft!==void 0?ft.length:0,qt=0;H.morphAttributes.position!==void 0&&(qt=1),H.morphAttributes.normal!==void 0&&(qt=2),H.morphAttributes.color!==void 0&&(qt=3);let Wt,me,re,$;if(ot){let de=ts[ot];Wt=de.vertexShader,me=de.fragmentShader}else Wt=S.vertexShader,me=S.fragmentShader,h.update(S),re=h.getVertexShaderID(S),$=h.getFragmentShaderID(S);let nt=n.getRenderTarget(),k=n.state.buffers.depth.getReversed(),G=D.isInstancedMesh===!0,ut=D.isBatchedMesh===!0,Ut=!!S.map,Lt=!!S.matcap,L=!!tt,ce=!!S.aoMap,Nt=!!S.lightMap,Mt=!!S.bumpMap,_t=!!S.normalMap,ie=!!S.displacementMap,yt=!!S.emissiveMap,Zt=!!S.metalnessMap,Pe=!!S.roughnessMap,fe=S.anisotropy>0,P=S.clearcoat>0,A=S.dispersion>0,V=S.iridescence>0,j=S.sheen>0,it=S.transmission>0,Z=fe&&!!S.anisotropyMap,Dt=P&&!!S.clearcoatMap,lt=P&&!!S.clearcoatNormalMap,Ct=P&&!!S.clearcoatRoughnessMap,Pt=V&&!!S.iridescenceMap,at=V&&!!S.iridescenceThicknessMap,gt=j&&!!S.sheenColorMap,Vt=j&&!!S.sheenRoughnessMap,It=!!S.specularMap,pt=!!S.specularColorMap,$t=!!S.specularIntensityMap,N=it&&!!S.transmissionMap,ct=it&&!!S.thicknessMap,ht=!!S.gradientMap,St=!!S.alphaMap,st=S.alphaTest>0,et=!!S.alphaHash,Et=!!S.extensions,Kt=vs;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Kt=n.toneMapping);let Te={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:Wt,fragmentShader:me,defines:S.defines,customVertexShaderID:re,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:ut,batchingColor:ut&&D._colorsTexture!==null,instancing:G,instancingColor:G&&D.instanceColor!==null,instancingMorph:G&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ar,alphaToCoverage:!!S.alphaToCoverage,map:Ut,matcap:Lt,envMap:L,envMapMode:L&&tt.mapping,envMapCubeUVHeight:W,aoMap:ce,lightMap:Nt,bumpMap:Mt,normalMap:_t,displacementMap:f&&ie,emissiveMap:yt,normalMapObjectSpace:_t&&S.normalMapType===rp,normalMapTangentSpace:_t&&S.normalMapType===sp,metalnessMap:Zt,roughnessMap:Pe,anisotropy:fe,anisotropyMap:Z,clearcoat:P,clearcoatMap:Dt,clearcoatNormalMap:lt,clearcoatRoughnessMap:Ct,dispersion:A,iridescence:V,iridescenceMap:Pt,iridescenceThicknessMap:at,sheen:j,sheenColorMap:gt,sheenRoughnessMap:Vt,specularMap:It,specularColorMap:pt,specularIntensityMap:$t,transmission:it,transmissionMap:N,thicknessMap:ct,gradientMap:ht,opaque:S.transparent===!1&&S.blending===bs&&S.alphaToCoverage===!1,alphaMap:St,alphaTest:st,alphaHash:et,combine:S.combine,mapUv:Ut&&m(S.map.channel),aoMapUv:ce&&m(S.aoMap.channel),lightMapUv:Nt&&m(S.lightMap.channel),bumpMapUv:Mt&&m(S.bumpMap.channel),normalMapUv:_t&&m(S.normalMap.channel),displacementMapUv:ie&&m(S.displacementMap.channel),emissiveMapUv:yt&&m(S.emissiveMap.channel),metalnessMapUv:Zt&&m(S.metalnessMap.channel),roughnessMapUv:Pe&&m(S.roughnessMap.channel),anisotropyMapUv:Z&&m(S.anisotropyMap.channel),clearcoatMapUv:Dt&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:lt&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:at&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&m(S.sheenRoughnessMap.channel),specularMapUv:It&&m(S.specularMap.channel),specularColorMapUv:pt&&m(S.specularColorMap.channel),specularIntensityMapUv:$t&&m(S.specularIntensityMap.channel),transmissionMapUv:N&&m(S.transmissionMap.channel),thicknessMapUv:ct&&m(S.thicknessMap.channel),alphaMapUv:St&&m(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(_t||fe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Ut||St),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:qt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:Ut&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===be,decodeVideoTextureEmissive:yt&&S.emissiveMap.isVideoTexture===!0&&oe.getTransfer(S.emissiveMap.colorSpace)===be,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ji,flipSided:S.side===En,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Et&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&S.extensions.multiDraw===!0||ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function u(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)w.push(C),w.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(w,S),y(w,S),w.push(n.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function b(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let w=p[S.type],C;if(w){let I=ts[w];C=gp.clone(I.uniforms)}else C=S.uniforms;return C}function v(S,w){let C;for(let I=0,D=l.length;I<D;I++){let U=l[I];if(U.cacheKey===w){C=U,++C.usedTimes;break}}return C===void 0&&(C=new Db(n,w,S,s),l.push(C)),C}function E(S){if(--S.usedTimes===0){let w=l.indexOf(S);l[w]=l[l.length-1],l.pop(),S.destroy()}}function _(S){h.remove(S)}function T(){h.dispose()}return{getParameters:x,getProgramCacheKey:u,getUniforms:M,acquireProgram:v,releaseProgram:E,releaseShaderCache:_,programs:l,dispose:T}}function zb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,h){n.get(o)[a]=h}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Fb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Op(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kp(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(d,f,g,p,m,x){let u=n[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:g,groupOrder:p,renderOrder:d.renderOrder,z:m,group:x},n[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=g,u.groupOrder=p,u.renderOrder=d.renderOrder,u.z=m,u.group=x),t++,u}function a(d,f,g,p,m,x){let u=o(d,f,g,p,m,x);g.transmission>0?i.push(u):g.transparent===!0?r.push(u):e.push(u)}function h(d,f,g,p,m,x){let u=o(d,f,g,p,m,x);g.transmission>0?i.unshift(u):g.transparent===!0?r.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||Fb),i.length>1&&i.sort(f||Op),r.length>1&&r.sort(f||Op)}function l(){for(let d=t,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:h,finish:l,sort:c}}function Ob(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new kp,n.set(i,[o])):r>=s.length?(o=new kp,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function kb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new he};break;case"SpotLight":e={position:new z,direction:new z,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function Bb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Vb=0;function Hb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gb(n){let t=new kb,e=Bb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let r=new z,s=new Le,o=new Le;function a(c){let l=0,d=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let g=0,p=0,m=0,x=0,u=0,b=0,y=0,M=0,v=0,E=0,_=0;c.sort(Hb);for(let S=0,w=c.length;S<w;S++){let C=c[S],I=C.color,D=C.intensity,U=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)l+=I.r*D,d+=I.g*D,f+=I.b*D;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],D);_++}else if(C.isDirectionalLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,W=e.get(C);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=C.shadow.matrix,b++}i.directional[g]=B,g++}else if(C.isSpotLight){let B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(I).multiplyScalar(D),B.distance=U,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[m]=B;let tt=C.shadow;if(C.map&&(i.spotLightMap[v]=C.map,v++,tt.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[m]=tt.matrix,C.castShadow){let W=e.get(C);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,i.spotShadow[m]=W,i.spotShadowMap[m]=H,M++}m++}else if(C.isRectAreaLight){let B=t.get(C);B.color.copy(I).multiplyScalar(D),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[x]=B,x++}else if(C.isPointLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let tt=C.shadow,W=e.get(C);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,W.shadowCameraNear=tt.camera.near,W.shadowCameraFar=tt.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=C.shadow.matrix,y++}i.point[p]=B,p++}else if(C.isHemisphereLight){let B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(D),B.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[u]=B,u++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=d,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==g||T.pointLength!==p||T.spotLength!==m||T.rectAreaLength!==x||T.hemiLength!==u||T.numDirectionalShadows!==b||T.numPointShadows!==y||T.numSpotShadows!==M||T.numSpotMaps!==v||T.numLightProbes!==_)&&(i.directional.length=g,i.spot.length=m,i.rectArea.length=x,i.point.length=p,i.hemi.length=u,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+v-E,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=_,T.directionalLength=g,T.pointLength=p,T.spotLength=m,T.rectAreaLength=x,T.hemiLength=u,T.numDirectionalShadows=b,T.numPointShadows=y,T.numSpotShadows=M,T.numSpotMaps=v,T.numLightProbes=_,i.version=Vb++)}function h(c,l){let d=0,f=0,g=0,p=0,m=0,x=l.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){let y=c[u];if(y.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(x),d++}else if(y.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(x),g++}else if(y.isRectAreaLight){let M=i.rectArea[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),o.identity(),s.copy(y.matrixWorld),s.premultiply(x),o.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(x),m++}}}return{setup:a,setupView:h,state:i}}function Bp(n){let t=new Gb(n),e=[],i=[];function r(l){c.camera=l,e.length=0,i.length=0}function s(l){e.push(l)}function o(l){i.push(l)}function a(){t.setup(e)}function h(l){t.setupView(e,l)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:h,pushLight:s,pushShadow:o}}function Wb(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Bp(n),t.set(r,[a])):s>=o.length?(a=new Bp(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qb=`uniform sampler2D shadow_pass;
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
}`;function Yb(n,t,e){let i=new ka,r=new se,s=new se,o=new qe,a=new gl({depthPacking:ip}),h=new xl,c={},l=e.maxTextureSize,d={[xs]:En,[En]:xs,[Ji]:Ji},f=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Xb,fragmentShader:qb}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let p=new Ve;p.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new hn(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=h0;let u=this.type;this.render=function(E,_,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;let S=n.getRenderTarget(),w=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(_s),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=u!==Ki&&this.type===Ki,U=u===Ki&&this.type!==Ki;for(let H=0,B=E.length;H<B;H++){let tt=E[H],W=tt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let ot=W.getFrameExtents();if(r.multiply(ot),s.copy(W.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(s.x=Math.floor(l/ot.x),r.x=s.x*ot.x,W.mapSize.x=s.x),r.y>l&&(s.y=Math.floor(l/ot.y),r.y=s.y*ot.y,W.mapSize.y=s.y)),W.map===null||D===!0||U===!0){let bt=this.type!==Ki?{minFilter:Xn,magFilter:Xn}:{};W.map!==null&&W.map.dispose(),W.map=new gi(r.x,r.y,bt),W.map.texture.name=tt.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let ft=W.getViewportCount();for(let bt=0;bt<ft;bt++){let qt=W.getViewport(bt);o.set(s.x*qt.x,s.y*qt.y,s.x*qt.z,s.y*qt.w),I.viewport(o),W.updateMatrices(tt,bt),i=W.getFrustum(),M(_,T,W.camera,tt,this.type)}W.isPointLightShadow!==!0&&this.type===Ki&&b(W,T),W.needsUpdate=!1}u=this.type,x.needsUpdate=!1,n.setRenderTarget(S,w,C)};function b(E,_){let T=t.update(m);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gi(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,T,f,m,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value=E.mapSize,g.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,T,g,m,null)}function y(E,_,T,S){let w=null,C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)w=C;else if(w=T.isPointLight===!0?h:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=w.uuid,D=_.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let H=U[D];H===void 0&&(H=w.clone(),U[D]=H,_.addEventListener("dispose",v)),w=H}if(w.visible=_.visible,w.wireframe=_.wireframe,S===Ki?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:d[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=n.properties.get(w);I.light=T}return w}function M(E,_,T,S,w){if(E.visible===!1)return;if(E.layers.test(_.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Ki)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let D=t.update(E),U=E.material;if(Array.isArray(U)){let H=D.groups;for(let B=0,tt=H.length;B<tt;B++){let W=H[B],ot=U[W.materialIndex];if(ot&&ot.visible){let ft=y(E,ot,S,w);E.onBeforeShadow(n,E,_,T,D,ft,W),n.renderBufferDirect(T,null,D,ft,E,W),E.onAfterShadow(n,E,_,T,D,ft,W)}}}else if(U.visible){let H=y(E,U,S,w);E.onBeforeShadow(n,E,_,T,D,H,null),n.renderBufferDirect(T,null,D,H,E,null),E.onAfterShadow(n,E,_,T,D,H,null)}}let I=E.children;for(let D=0,U=I.length;D<U;D++)M(I[D],_,T,S,w)}function v(E){E.target.removeEventListener("dispose",v);for(let T in c){let S=c[T],w=E.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var Zb={[Rl]:Pl,[Il]:Ul,[Ll]:Nl,[Er]:Dl,[Pl]:Rl,[Ul]:Il,[Nl]:Ll,[Dl]:Er};function Kb(n,t){function e(){let N=!1,ct=new qe,ht=null,St=new qe(0,0,0,0);return{setMask:function(st){ht!==st&&!N&&(n.colorMask(st,st,st,st),ht=st)},setLocked:function(st){N=st},setClear:function(st,et,Et,Kt,Te){Te===!0&&(st*=Kt,et*=Kt,Et*=Kt),ct.set(st,et,Et,Kt),St.equals(ct)===!1&&(n.clearColor(st,et,Et,Kt),St.copy(ct))},reset:function(){N=!1,ht=null,St.set(-1,0,0,0)}}}function i(){let N=!1,ct=!1,ht=null,St=null,st=null;return{setReversed:function(et){if(ct!==et){let Et=t.get("EXT_clip_control");et?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),ct=et;let Kt=st;st=null,this.setClear(Kt)}},getReversed:function(){return ct},setTest:function(et){et?nt(n.DEPTH_TEST):k(n.DEPTH_TEST)},setMask:function(et){ht!==et&&!N&&(n.depthMask(et),ht=et)},setFunc:function(et){if(ct&&(et=Zb[et]),St!==et){switch(et){case Rl:n.depthFunc(n.NEVER);break;case Pl:n.depthFunc(n.ALWAYS);break;case Il:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case Ll:n.depthFunc(n.EQUAL);break;case Dl:n.depthFunc(n.GEQUAL);break;case Ul:n.depthFunc(n.GREATER);break;case Nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=et}},setLocked:function(et){N=et},setClear:function(et){st!==et&&(ct&&(et=1-et),n.clearDepth(et),st=et)},reset:function(){N=!1,ht=null,St=null,st=null,ct=!1}}}function r(){let N=!1,ct=null,ht=null,St=null,st=null,et=null,Et=null,Kt=null,Te=null;return{setTest:function(de){N||(de?nt(n.STENCIL_TEST):k(n.STENCIL_TEST))},setMask:function(de){ct!==de&&!N&&(n.stencilMask(de),ct=de)},setFunc:function(de,os,ki){(ht!==de||St!==os||st!==ki)&&(n.stencilFunc(de,os,ki),ht=de,St=os,st=ki)},setOp:function(de,os,ki){(et!==de||Et!==os||Kt!==ki)&&(n.stencilOp(de,os,ki),et=de,Et=os,Kt=ki)},setLocked:function(de){N=de},setClear:function(de){Te!==de&&(n.clearStencil(de),Te=de)},reset:function(){N=!1,ct=null,ht=null,St=null,st=null,et=null,Et=null,Kt=null,Te=null}}}let s=new e,o=new i,a=new r,h=new WeakMap,c=new WeakMap,l={},d={},f=new WeakMap,g=[],p=null,m=!1,x=null,u=null,b=null,y=null,M=null,v=null,E=null,_=new he(0,0,0),T=0,S=!1,w=null,C=null,I=null,D=null,U=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,tt=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=tt>=2);let ot=null,ft={},bt=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),Wt=new qe().fromArray(bt),me=new qe().fromArray(qt);function re(N,ct,ht,St){let st=new Uint8Array(4),et=n.createTexture();n.bindTexture(N,et),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Et=0;Et<ht;Et++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(ct+Et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return et}let $={};$[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(Er),Mt(!1),_t(l0),nt(n.CULL_FACE),ce(_s);function nt(N){l[N]!==!0&&(n.enable(N),l[N]=!0)}function k(N){l[N]!==!1&&(n.disable(N),l[N]=!1)}function G(N,ct){return d[N]!==ct?(n.bindFramebuffer(N,ct),d[N]=ct,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ct),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function ut(N,ct){let ht=g,St=!1;if(N){ht=f.get(ct),ht===void 0&&(ht=[],f.set(ct,ht));let st=N.textures;if(ht.length!==st.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Et=st.length;et<Et;et++)ht[et]=n.COLOR_ATTACHMENT0+et;ht.length=st.length,St=!0}}else ht[0]!==n.BACK&&(ht[0]=n.BACK,St=!0);St&&n.drawBuffers(ht)}function Ut(N){return p!==N?(n.useProgram(N),p=N,!0):!1}let Lt={[qs]:n.FUNC_ADD,[Rd]:n.FUNC_SUBTRACT,[Pd]:n.FUNC_REVERSE_SUBTRACT};Lt[Id]=n.MIN,Lt[Ld]=n.MAX;let L={[Dd]:n.ZERO,[Ud]:n.ONE,[Nd]:n.SRC_COLOR,[tl]:n.SRC_ALPHA,[Vd]:n.SRC_ALPHA_SATURATE,[kd]:n.DST_COLOR,[Fd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[el]:n.ONE_MINUS_SRC_ALPHA,[Bd]:n.ONE_MINUS_DST_COLOR,[Od]:n.ONE_MINUS_DST_ALPHA,[Hd]:n.CONSTANT_COLOR,[Gd]:n.ONE_MINUS_CONSTANT_COLOR,[Wd]:n.CONSTANT_ALPHA,[Xd]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(N,ct,ht,St,st,et,Et,Kt,Te,de){if(N===_s){m===!0&&(k(n.BLEND),m=!1);return}if(m===!1&&(nt(n.BLEND),m=!0),N!==Cd){if(N!==x||de!==S){if((u!==qs||M!==qs)&&(n.blendEquation(n.FUNC_ADD),u=qs,M=qs),de)switch(N){case bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ur:n.blendFunc(n.ONE,n.ONE);break;case u0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case f0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case u0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case f0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,y=null,v=null,E=null,_.set(0,0,0),T=0,x=N,S=de}return}st=st||ct,et=et||ht,Et=Et||St,(ct!==u||st!==M)&&(n.blendEquationSeparate(Lt[ct],Lt[st]),u=ct,M=st),(ht!==b||St!==y||et!==v||Et!==E)&&(n.blendFuncSeparate(L[ht],L[St],L[et],L[Et]),b=ht,y=St,v=et,E=Et),(Kt.equals(_)===!1||Te!==T)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Te),_.copy(Kt),T=Te),x=N,S=!1}function Nt(N,ct){N.side===Ji?k(n.CULL_FACE):nt(n.CULL_FACE);let ht=N.side===En;ct&&(ht=!ht),Mt(ht),N.blending===bs&&N.transparent===!1?ce(_s):ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let St=N.stencilWrite;a.setTest(St),St&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),yt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):k(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(N){w!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),w=N)}function _t(N){N!==Td?(nt(n.CULL_FACE),N!==C&&(N===l0?n.cullFace(n.BACK):N===Ed?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):k(n.CULL_FACE),C=N}function ie(N){N!==I&&(B&&n.lineWidth(N),I=N)}function yt(N,ct,ht){N?(nt(n.POLYGON_OFFSET_FILL),(D!==ct||U!==ht)&&(n.polygonOffset(ct,ht),D=ct,U=ht)):k(n.POLYGON_OFFSET_FILL)}function Zt(N){N?nt(n.SCISSOR_TEST):k(n.SCISSOR_TEST)}function Pe(N){N===void 0&&(N=n.TEXTURE0+H-1),ot!==N&&(n.activeTexture(N),ot=N)}function fe(N,ct,ht){ht===void 0&&(ot===null?ht=n.TEXTURE0+H-1:ht=ot);let St=ft[ht];St===void 0&&(St={type:void 0,texture:void 0},ft[ht]=St),(St.type!==N||St.texture!==ct)&&(ot!==ht&&(n.activeTexture(ht),ot=ht),n.bindTexture(N,ct||$[N]),St.type=N,St.texture=ct)}function P(){let N=ft[ot];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(N){Wt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Wt.copy(N))}function Vt(N){me.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),me.copy(N))}function It(N,ct){let ht=c.get(ct);ht===void 0&&(ht=new WeakMap,c.set(ct,ht));let St=ht.get(N);St===void 0&&(St=n.getUniformBlockIndex(ct,N.name),ht.set(N,St))}function pt(N,ct){let St=c.get(ct).get(N);h.get(ct)!==St&&(n.uniformBlockBinding(ct,St,N.__bindingPointIndex),h.set(ct,St))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},ot=null,ft={},d={},f=new WeakMap,g=[],p=null,m=!1,x=null,u=null,b=null,y=null,M=null,v=null,E=null,_=new he(0,0,0),T=0,S=!1,w=null,C=null,I=null,D=null,U=null,Wt.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:nt,disable:k,bindFramebuffer:G,drawBuffers:ut,useProgram:Ut,setBlending:ce,setMaterial:Nt,setFlipSided:Mt,setCullFace:_t,setLineWidth:ie,setPolygonOffset:yt,setScissorTest:Zt,activeTexture:Pe,bindTexture:fe,unbindTexture:P,compressedTexImage2D:A,compressedTexImage3D:V,texImage2D:Pt,texImage3D:at,updateUBOMapping:It,uniformBlockBinding:pt,texStorage2D:lt,texStorage3D:Ct,texSubImage2D:j,texSubImage3D:it,compressedTexSubImage2D:Z,compressedTexSubImage3D:Dt,scissor:gt,viewport:Vt,reset:$t}}function Jb(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,l=new WeakMap,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,A){return g?new OffscreenCanvas(P,A):Pa("canvas")}function m(P,A,V){let j=1,it=fe(P);if((it.width>V||it.height>V)&&(j=V/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(j*it.width),Dt=Math.floor(j*it.height);d===void 0&&(d=p(Z,Dt));let lt=A?p(Z,Dt):d;return lt.width=Z,lt.height=Dt,lt.getContext("2d").drawImage(P,0,0,Z,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Dt+")."),lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function x(P){return P.generateMipmaps}function u(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,A,V,j,it=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=A;if(A===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8)),A===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),A===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8)),A===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),A===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),A===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),A===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),A===n.RGBA){let Dt=it?Ca:oe.getTransfer(j);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=Dt===be?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function M(P,A){let V;return P?A===null||A===tr||A===Lo?V=n.DEPTH24_STENCIL8:A===Qi?V=n.DEPTH32F_STENCIL8:A===Po&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===tr||A===Lo?V=n.DEPTH_COMPONENT24:A===Qi?V=n.DEPTH_COMPONENT32F:A===Po&&(V=n.DEPTH_COMPONENT16),V}function v(P,A){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xn&&P.minFilter!==ii?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function E(P){let A=P.target;A.removeEventListener("dispose",E),T(A),A.isVideoTexture&&l.delete(A)}function _(P){let A=P.target;A.removeEventListener("dispose",_),w(A)}function T(P){let A=i.get(P);if(A.__webglInit===void 0)return;let V=P.source,j=f.get(V);if(j){let it=j[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(P),Object.keys(j).length===0&&f.delete(V)}i.remove(P)}function S(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let V=P.source,j=f.get(V);delete j[A.__cacheKey],o.memory.textures--}function w(P){let A=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let it=0;it<A.__webglFramebuffer[j].length;it++)n.deleteFramebuffer(A.__webglFramebuffer[j][it]);else n.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)n.deleteFramebuffer(A.__webglFramebuffer[j]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let V=P.textures;for(let j=0,it=V.length;j<it;j++){let Z=i.get(V[j]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(V[j])}i.remove(P)}let C=0;function I(){C=0}function D(){let P=C;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),C+=1,P}function U(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function H(P,A){let V=i.get(P);if(P.isVideoTexture&&Zt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,P,A);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+A)}function B(P,A){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){$(V,P,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+A)}function tt(P,A){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){$(V,P,A);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+A)}function W(P,A){let V=i.get(P);if(P.version>0&&V.__version!==P.version){nt(V,P,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+A)}let ot={[So]:n.REPEAT,[Ws]:n.CLAMP_TO_EDGE,[nl]:n.MIRRORED_REPEAT},ft={[Xn]:n.NEAREST,[ep]:n.NEAREST_MIPMAP_NEAREST,[Za]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[Ol]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},bt={[op]:n.NEVER,[fp]:n.ALWAYS,[ap]:n.LESS,[S0]:n.LEQUAL,[cp]:n.EQUAL,[up]:n.GEQUAL,[lp]:n.GREATER,[hp]:n.NOTEQUAL};function qt(P,A){if(A.type===Qi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ii||A.magFilter===Ol||A.magFilter===Za||A.magFilter===$i||A.minFilter===ii||A.minFilter===Ol||A.minFilter===Za||A.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ot[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ot[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ot[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ft[A.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ft[A.minFilter]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,bt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Xn||A.minFilter!==Za&&A.minFilter!==$i||A.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Wt(P,A){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",E));let j=A.source,it=f.get(j);it===void 0&&(it={},f.set(j,it));let Z=U(A);if(Z!==P.__cacheKey){it[Z]===void 0&&(it[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[Z].usedTimes++;let Dt=it[P.__cacheKey];Dt!==void 0&&(it[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(A)),P.__cacheKey=Z,P.__webglTexture=it[Z].texture}return V}function me(P,A,V){return Math.floor(Math.floor(P/V)/A)}function re(P,A,V,j){let Z=P.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,V,j,A.data);else{Z.sort((at,gt)=>at.start-gt.start);let Dt=0;for(let at=1;at<Z.length;at++){let gt=Z[Dt],Vt=Z[at],It=gt.start+gt.count,pt=me(Vt.start,A.width,4),$t=me(gt.start,A.width,4);Vt.start<=It+1&&pt===$t&&me(Vt.start+Vt.count-1,A.width,4)===pt?gt.count=Math.max(gt.count,Vt.start+Vt.count-gt.start):(++Dt,Z[Dt]=Vt)}Z.length=Dt+1;let lt=n.getParameter(n.UNPACK_ROW_LENGTH),Ct=n.getParameter(n.UNPACK_SKIP_PIXELS),Pt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let at=0,gt=Z.length;at<gt;at++){let Vt=Z[at],It=Math.floor(Vt.start/4),pt=Math.ceil(Vt.count/4),$t=It%A.width,N=Math.floor(It/A.width),ct=pt,ht=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,$t,N,ct,ht,V,j,A.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,lt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function $(P,A,V){let j=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=n.TEXTURE_3D);let it=Wt(P,A),Z=A.source;e.bindTexture(j,P.__webglTexture,n.TEXTURE0+V);let Dt=i.get(Z);if(Z.version!==Dt.__version||it===!0){e.activeTexture(n.TEXTURE0+V);let lt=oe.getPrimaries(oe.workingColorSpace),Ct=A.colorSpace===Ms?null:oe.getPrimaries(A.colorSpace),Pt=A.colorSpace===Ms||lt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let at=m(A.image,!1,r.maxTextureSize);at=Pe(A,at);let gt=s.convert(A.format,A.colorSpace),Vt=s.convert(A.type),It=y(A.internalFormat,gt,Vt,A.colorSpace,A.isVideoTexture);qt(j,A);let pt,$t=A.mipmaps,N=A.isVideoTexture!==!0,ct=Dt.__version===void 0||it===!0,ht=Z.dataReady,St=v(A,at);if(A.isDepthTexture)It=M(A.format===Do,A.type),ct&&(N?e.texStorage2D(n.TEXTURE_2D,1,It,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,It,at.width,at.height,0,gt,Vt,null));else if(A.isDataTexture)if($t.length>0){N&&ct&&e.texStorage2D(n.TEXTURE_2D,St,It,$t[0].width,$t[0].height);for(let st=0,et=$t.length;st<et;st++)pt=$t[st],N?ht&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,Vt,pt.data):e.texImage2D(n.TEXTURE_2D,st,It,pt.width,pt.height,0,gt,Vt,pt.data);A.generateMipmaps=!1}else N?(ct&&e.texStorage2D(n.TEXTURE_2D,St,It,at.width,at.height),ht&&re(A,at,gt,Vt)):e.texImage2D(n.TEXTURE_2D,0,It,at.width,at.height,0,gt,Vt,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){N&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,It,$t[0].width,$t[0].height,at.depth);for(let st=0,et=$t.length;st<et;st++)if(pt=$t[st],A.format!==bi)if(gt!==null)if(N){if(ht)if(A.layerUpdates.size>0){let Et=P0(pt.width,pt.height,A.format,A.type);for(let Kt of A.layerUpdates){let Te=pt.data.subarray(Kt*Et/pt.data.BYTES_PER_ELEMENT,(Kt+1)*Et/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Kt,pt.width,pt.height,1,gt,Te)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,at.depth,gt,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,It,pt.width,pt.height,at.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ht&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,at.depth,gt,Vt,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,It,pt.width,pt.height,at.depth,0,gt,Vt,pt.data)}else{N&&ct&&e.texStorage2D(n.TEXTURE_2D,St,It,$t[0].width,$t[0].height);for(let st=0,et=$t.length;st<et;st++)pt=$t[st],A.format!==bi?gt!==null?N?ht&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,It,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ht&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,Vt,pt.data):e.texImage2D(n.TEXTURE_2D,st,It,pt.width,pt.height,0,gt,Vt,pt.data)}else if(A.isDataArrayTexture)if(N){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,It,at.width,at.height,at.depth),ht)if(A.layerUpdates.size>0){let st=P0(at.width,at.height,A.format,A.type);for(let et of A.layerUpdates){let Et=at.data.subarray(et*st/at.data.BYTES_PER_ELEMENT,(et+1)*st/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,gt,Vt,Et)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,gt,Vt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,It,at.width,at.height,at.depth,0,gt,Vt,at.data);else if(A.isData3DTexture)N?(ct&&e.texStorage3D(n.TEXTURE_3D,St,It,at.width,at.height,at.depth),ht&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,gt,Vt,at.data)):e.texImage3D(n.TEXTURE_3D,0,It,at.width,at.height,at.depth,0,gt,Vt,at.data);else if(A.isFramebufferTexture){if(ct)if(N)e.texStorage2D(n.TEXTURE_2D,St,It,at.width,at.height);else{let st=at.width,et=at.height;for(let Et=0;Et<St;Et++)e.texImage2D(n.TEXTURE_2D,Et,It,st,et,0,gt,Vt,null),st>>=1,et>>=1}}else if($t.length>0){if(N&&ct){let st=fe($t[0]);e.texStorage2D(n.TEXTURE_2D,St,It,st.width,st.height)}for(let st=0,et=$t.length;st<et;st++)pt=$t[st],N?ht&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,gt,Vt,pt):e.texImage2D(n.TEXTURE_2D,st,It,gt,Vt,pt);A.generateMipmaps=!1}else if(N){if(ct){let st=fe(at);e.texStorage2D(n.TEXTURE_2D,St,It,st.width,st.height)}ht&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Vt,at)}else e.texImage2D(n.TEXTURE_2D,0,It,gt,Vt,at);x(A)&&u(j),Dt.__version=Z.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function nt(P,A,V){if(A.image.length!==6)return;let j=Wt(P,A),it=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);let Z=i.get(it);if(it.version!==Z.__version||j===!0){e.activeTexture(n.TEXTURE0+V);let Dt=oe.getPrimaries(oe.workingColorSpace),lt=A.colorSpace===Ms?null:oe.getPrimaries(A.colorSpace),Ct=A.colorSpace===Ms||Dt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Pt=A.isCompressedTexture||A.image[0].isCompressedTexture,at=A.image[0]&&A.image[0].isDataTexture,gt=[];for(let et=0;et<6;et++)!Pt&&!at?gt[et]=m(A.image[et],!0,r.maxCubemapSize):gt[et]=at?A.image[et].image:A.image[et],gt[et]=Pe(A,gt[et]);let Vt=gt[0],It=s.convert(A.format,A.colorSpace),pt=s.convert(A.type),$t=y(A.internalFormat,It,pt,A.colorSpace),N=A.isVideoTexture!==!0,ct=Z.__version===void 0||j===!0,ht=it.dataReady,St=v(A,Vt);qt(n.TEXTURE_CUBE_MAP,A);let st;if(Pt){N&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,$t,Vt.width,Vt.height);for(let et=0;et<6;et++){st=gt[et].mipmaps;for(let Et=0;Et<st.length;Et++){let Kt=st[Et];A.format!==bi?It!==null?N?ht&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et,0,0,Kt.width,Kt.height,It,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et,$t,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et,0,0,Kt.width,Kt.height,It,pt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et,$t,Kt.width,Kt.height,0,It,pt,Kt.data)}}}else{if(st=A.mipmaps,N&&ct){st.length>0&&St++;let et=fe(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,$t,et.width,et.height)}for(let et=0;et<6;et++)if(at){N?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,gt[et].width,gt[et].height,It,pt,gt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,gt[et].width,gt[et].height,0,It,pt,gt[et].data);for(let Et=0;Et<st.length;Et++){let Te=st[Et].image[et].image;N?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et+1,0,0,Te.width,Te.height,It,pt,Te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et+1,$t,Te.width,Te.height,0,It,pt,Te.data)}}else{N?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,It,pt,gt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,It,pt,gt[et]);for(let Et=0;Et<st.length;Et++){let Kt=st[Et];N?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et+1,0,0,It,pt,Kt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Et+1,$t,It,pt,Kt.image[et])}}}x(A)&&u(n.TEXTURE_CUBE_MAP),Z.__version=it.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function k(P,A,V,j,it,Z){let Dt=s.convert(V.format,V.colorSpace),lt=s.convert(V.type),Ct=y(V.internalFormat,Dt,lt,V.colorSpace),Pt=i.get(A),at=i.get(V);if(at.__renderTarget=A,!Pt.__hasExternalTextures){let gt=Math.max(1,A.width>>Z),Vt=Math.max(1,A.height>>Z);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,Ct,gt,Vt,A.depth,0,Dt,lt,null):e.texImage2D(it,Z,Ct,gt,Vt,0,Dt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),yt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,it,at.__webglTexture,0,ie(A)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,it,at.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function G(P,A,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let j=A.depthTexture,it=j&&j.isDepthTexture?j.type:null,Z=M(A.stencilBuffer,it),Dt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=ie(A);yt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,Z,A.width,A.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Z,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Z,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,P)}else{let j=A.textures;for(let it=0;it<j.length;it++){let Z=j[it],Dt=s.convert(Z.format,Z.colorSpace),lt=s.convert(Z.type),Ct=y(Z.internalFormat,Dt,lt,Z.colorSpace),Pt=ie(A);V&&yt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,Ct,A.width,A.height):yt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,Ct,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ut(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);let it=j.__webglTexture,Z=ie(A);if(A.depthTexture.format===wo)yt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(A.depthTexture.format===Do)yt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ut(P){let A=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=j}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let j=P.texture.mipmaps;j&&j.length>0?ut(A.__webglFramebuffer[0],P):ut(A.__webglFramebuffer,P)}else if(V){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=n.createRenderbuffer(),G(A.__webglDepthbuffer[j],P,!1);else{let it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}else{let j=P.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),G(A.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(P,A,V){let j=i.get(P);A!==void 0&&k(j.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ut(P)}function L(P){let A=P.texture,V=i.get(P),j=i.get(A);P.addEventListener("dispose",_);let it=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=A.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[lt]=[];for(let Ct=0;Ct<A.mipmaps.length;Ct++)V.__webglFramebuffer[lt][Ct]=n.createFramebuffer()}else V.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let lt=0;lt<A.mipmaps.length;lt++)V.__webglFramebuffer[lt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let lt=0,Ct=it.length;lt<Ct;lt++){let Pt=i.get(it[lt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&yt(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let lt=0;lt<it.length;lt++){let Ct=it[lt];V.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[lt]);let Pt=s.convert(Ct.format,Ct.colorSpace),at=s.convert(Ct.type),gt=y(Ct.internalFormat,Pt,at,Ct.colorSpace,P.isXRRenderTarget===!0),Vt=ie(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,gt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,V.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),G(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),qt(n.TEXTURE_CUBE_MAP,A);for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ct=0;Ct<A.mipmaps.length;Ct++)k(V.__webglFramebuffer[lt][Ct],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ct);else k(V.__webglFramebuffer[lt],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);x(A)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let lt=0,Ct=it.length;lt<Ct;lt++){let Pt=it[lt],at=i.get(Pt),gt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,at.__webglTexture),qt(gt,Pt),k(V.__webglFramebuffer,P,Pt,n.COLOR_ATTACHMENT0+lt,gt,0),x(Pt)&&u(gt)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,j.__webglTexture),qt(lt,A),A.mipmaps&&A.mipmaps.length>0)for(let Ct=0;Ct<A.mipmaps.length;Ct++)k(V.__webglFramebuffer[Ct],P,A,n.COLOR_ATTACHMENT0,lt,Ct);else k(V.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,lt,0);x(A)&&u(lt),e.unbindTexture()}P.depthBuffer&&Ut(P)}function ce(P){let A=P.textures;for(let V=0,j=A.length;V<j;V++){let it=A[V];if(x(it)){let Z=b(P),Dt=i.get(it).__webglTexture;e.bindTexture(Z,Dt),u(Z),e.unbindTexture()}}}let Nt=[],Mt=[];function _t(P){if(P.samples>0){if(yt(P)===!1){let A=P.textures,V=P.width,j=P.height,it=n.COLOR_BUFFER_BIT,Z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(P),lt=A.length>1;if(lt)for(let Pt=0;Pt<A.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Ct=P.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let at=i.get(A[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,it,n.NEAREST),h===!0&&(Nt.length=0,Mt.length=0,Nt.push(n.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Nt.push(Z),Mt.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Mt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let Pt=0;Pt<A.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let at=i.get(A[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&h){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ie(P){return Math.min(r.maxSamples,P.samples)}function yt(P){let A=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Zt(P){let A=o.render.frame;l.get(P)!==A&&(l.set(P,A),P.update())}function Pe(P,A){let V=P.colorSpace,j=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Ar&&V!==Ms&&(oe.getTransfer(V)===be?(j!==bi||it!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function fe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=H,this.setTexture2DArray=B,this.setTexture3D=tt,this.setTextureCube=W,this.rebindTextures=Lt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=k,this.useMultisampledRTT=yt}function $b(n,t){function e(i,r=Ms){let s,o=oe.getTransfer(r);if(i===ji)return n.UNSIGNED_BYTE;if(i===Bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===x0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===b0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===m0)return n.BYTE;if(i===g0)return n.SHORT;if(i===Po)return n.UNSIGNED_SHORT;if(i===kl)return n.INT;if(i===tr)return n.UNSIGNED_INT;if(i===Qi)return n.FLOAT;if(i===Io)return n.HALF_FLOAT;if(i===y0)return n.ALPHA;if(i===_0)return n.RGB;if(i===bi)return n.RGBA;if(i===wo)return n.DEPTH_COMPONENT;if(i===Do)return n.DEPTH_STENCIL;if(i===v0)return n.RED;if(i===Hl)return n.RED_INTEGER;if(i===M0)return n.RG;if(i===Gl)return n.RG_INTEGER;if(i===Wl)return n.RGBA_INTEGER;if(i===Ka||i===Ja||i===$a||i===ja)if(o===be)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ka)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ka)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xl||i===ql||i===Yl||i===Zl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Xl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ql)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kl||i===Jl||i===$l)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Kl||i===Jl)return o===be?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$l)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jl||i===Ql||i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===hh||i===uh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===jl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ql)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===th)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ih)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ah)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ch)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uh)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fh||i===dh||i===ph)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===fh)return o===be?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ph)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mh||i===gh||i===xh||i===bh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===mh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===gh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qb=`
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

}`,G0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ye({vertexShader:jb,fragmentShader:Qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new hn(new ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},W0=class extends ys{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",h=1,c=null,l=null,d=null,f=null,g=null,p=null,m=typeof XRWebGLBinding<"u",x=new G0,u={},b=e.getContextAttributes(),y=null,M=null,v=[],E=[],_=new se,T=null,S=new ln;S.viewport=new qe;let w=new ln;w.viewport=new qe;let C=[S,w],I=new Cl,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=v[$];return nt===void 0&&(nt=new Ao,v[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=v[$];return nt===void 0&&(nt=new Ao,v[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=v[$];return nt===void 0&&(nt=new Ao,v[$]=nt),nt.getHandSpace()};function H($){let nt=E.indexOf($.inputSource);if(nt===-1)return;let k=v[nt];k!==void 0&&(k.update($.inputSource,$.frame,c||o),k.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",tt);for(let $=0;$<v.length;$++){let nt=E[$];nt!==null&&(E[$]=null,v[$].disconnect(nt))}D=null,U=null,x.reset();for(let $ in u)delete u[$];t.setRenderTarget(y),g=null,f=null,d=null,r=null,M=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d===null&&m&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",B),r.addEventListener("inputsourceschange",tt),b.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,G=null,ut=null;b.depth&&(ut=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=b.stencil?Do:wo,G=b.stencil?Lo:tr);let Ut={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Ut),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new gi(f.textureWidth,f.textureHeight,{format:bi,type:ji,depthTexture:new Ba(f.textureWidth,f.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let k={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,k),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new gi(g.framebufferWidth,g.framebufferHeight,{format:bi,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await r.requestReferenceSpace(a),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function tt($){for(let nt=0;nt<$.removed.length;nt++){let k=$.removed[nt],G=E.indexOf(k);G>=0&&(E[G]=null,v[G].disconnect(k))}for(let nt=0;nt<$.added.length;nt++){let k=$.added[nt],G=E.indexOf(k);if(G===-1){for(let Ut=0;Ut<v.length;Ut++)if(Ut>=E.length){E.push(k),G=Ut;break}else if(E[Ut]===null){E[Ut]=k,G=Ut;break}if(G===-1)break}let ut=v[G];ut&&ut.connect(k)}}let W=new z,ot=new z;function ft($,nt,k){W.setFromMatrixPosition(nt.matrixWorld),ot.setFromMatrixPosition(k.matrixWorld);let G=W.distanceTo(ot),ut=nt.projectionMatrix.elements,Ut=k.projectionMatrix.elements,Lt=ut[14]/(ut[10]-1),L=ut[14]/(ut[10]+1),ce=(ut[9]+1)/ut[5],Nt=(ut[9]-1)/ut[5],Mt=(ut[8]-1)/ut[0],_t=(Ut[8]+1)/Ut[0],ie=Lt*Mt,yt=Lt*_t,Zt=G/(-Mt+_t),Pe=Zt*-Mt;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Pe),$.translateZ(Zt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ut[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let fe=Lt+Zt,P=L+Zt,A=ie-Pe,V=yt+(G-Pe),j=ce*L/P*fe,it=Nt*L/P*fe;$.projectionMatrix.makePerspective(A,V,j,it,fe,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function bt($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let nt=$.near,k=$.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(k=x.depthFar)),I.near=w.near=S.near=nt,I.far=w.far=S.far=k,(D!==I.near||U!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=$.layers.mask|6,S.layers.mask=I.layers.mask&3,w.layers.mask=I.layers.mask&5;let G=$.parent,ut=I.cameras;bt(I,G);for(let Ut=0;Ut<ut.length;Ut++)bt(ut[Ut],G);ut.length===2?ft(I,S,w):I.projectionMatrix.copy(S.projectionMatrix),qt($,I,G)};function qt($,nt,k){k===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(k.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=rl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&g===null))return h},this.setFoveation=function($){h=$,f!==null&&(f.fixedFoveation=$),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function($){return u[$]};let Wt=null;function me($,nt){if(l=nt.getViewerPose(c||o),p=nt,l!==null){let k=l.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let G=!1;k.length!==I.cameras.length&&(I.cameras.length=0,G=!0);for(let L=0;L<k.length;L++){let ce=k[L],Nt=null;if(g!==null)Nt=g.getViewport(ce);else{let _t=d.getViewSubImage(f,ce);Nt=_t.viewport,L===0&&(t.setRenderTargetTextures(M,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(M))}let Mt=C[L];Mt===void 0&&(Mt=new ln,Mt.layers.enable(L),Mt.viewport=new qe,C[L]=Mt),Mt.matrix.fromArray(ce.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(ce.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),L===0&&(I.matrix.copy(Mt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),G===!0&&I.cameras.push(Mt)}let ut=r.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){d=i.getBinding();let L=d.getDepthInformation(k[0]);L&&L.isValid&&L.texture&&x.init(L,r.renderState)}if(ut&&ut.includes("camera-access")&&m){t.state.unbindTexture(),d=i.getBinding();for(let L=0;L<k.length;L++){let ce=k[L].camera;if(ce){let Nt=u[ce];Nt||(Nt=new Va,u[ce]=Nt);let Mt=d.getCameraImage(ce);Nt.sourceTexture=Mt}}}}for(let k=0;k<v.length;k++){let G=E[k],ut=v[k];G!==null&&ut!==void 0&&ut.update(G,nt,c||o)}Wt&&Wt($,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),p=null}let re=new Vp;re.setAnimationLoop(me),this.setAnimationLoop=function($){Wt=$},this.dispose=function(){}}},kr=new xi,ty=new Le;function ey(n,t){function e(x,u){x.matrixAutoUpdate===!0&&x.updateMatrix(),u.value.copy(x.matrix)}function i(x,u){u.color.getRGB(x.fogColor.value,A0(n)),u.isFog?(x.fogNear.value=u.near,x.fogFar.value=u.far):u.isFogExp2&&(x.fogDensity.value=u.density)}function r(x,u,b,y,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(x,u):u.isMeshToonMaterial?(s(x,u),d(x,u)):u.isMeshPhongMaterial?(s(x,u),l(x,u)):u.isMeshStandardMaterial?(s(x,u),f(x,u),u.isMeshPhysicalMaterial&&g(x,u,M)):u.isMeshMatcapMaterial?(s(x,u),p(x,u)):u.isMeshDepthMaterial?s(x,u):u.isMeshDistanceMaterial?(s(x,u),m(x,u)):u.isMeshNormalMaterial?s(x,u):u.isLineBasicMaterial?(o(x,u),u.isLineDashedMaterial&&a(x,u)):u.isPointsMaterial?h(x,u,b,y):u.isSpriteMaterial?c(x,u):u.isShadowMaterial?(x.color.value.copy(u.color),x.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(x,u){x.opacity.value=u.opacity,u.color&&x.diffuse.value.copy(u.color),u.emissive&&x.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(x.map.value=u.map,e(u.map,x.mapTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,e(u.alphaMap,x.alphaMapTransform)),u.bumpMap&&(x.bumpMap.value=u.bumpMap,e(u.bumpMap,x.bumpMapTransform),x.bumpScale.value=u.bumpScale,u.side===En&&(x.bumpScale.value*=-1)),u.normalMap&&(x.normalMap.value=u.normalMap,e(u.normalMap,x.normalMapTransform),x.normalScale.value.copy(u.normalScale),u.side===En&&x.normalScale.value.negate()),u.displacementMap&&(x.displacementMap.value=u.displacementMap,e(u.displacementMap,x.displacementMapTransform),x.displacementScale.value=u.displacementScale,x.displacementBias.value=u.displacementBias),u.emissiveMap&&(x.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,x.emissiveMapTransform)),u.specularMap&&(x.specularMap.value=u.specularMap,e(u.specularMap,x.specularMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest);let b=t.get(u),y=b.envMap,M=b.envMapRotation;y&&(x.envMap.value=y,kr.copy(M),kr.x*=-1,kr.y*=-1,kr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),x.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(kr)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=u.reflectivity,x.ior.value=u.ior,x.refractionRatio.value=u.refractionRatio),u.lightMap&&(x.lightMap.value=u.lightMap,x.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,x.lightMapTransform)),u.aoMap&&(x.aoMap.value=u.aoMap,x.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,x.aoMapTransform))}function o(x,u){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,u.map&&(x.map.value=u.map,e(u.map,x.mapTransform))}function a(x,u){x.dashSize.value=u.dashSize,x.totalSize.value=u.dashSize+u.gapSize,x.scale.value=u.scale}function h(x,u,b,y){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,x.size.value=u.size*b,x.scale.value=y*.5,u.map&&(x.map.value=u.map,e(u.map,x.uvTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,e(u.alphaMap,x.alphaMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest)}function c(x,u){x.diffuse.value.copy(u.color),x.opacity.value=u.opacity,x.rotation.value=u.rotation,u.map&&(x.map.value=u.map,e(u.map,x.mapTransform)),u.alphaMap&&(x.alphaMap.value=u.alphaMap,e(u.alphaMap,x.alphaMapTransform)),u.alphaTest>0&&(x.alphaTest.value=u.alphaTest)}function l(x,u){x.specular.value.copy(u.specular),x.shininess.value=Math.max(u.shininess,1e-4)}function d(x,u){u.gradientMap&&(x.gradientMap.value=u.gradientMap)}function f(x,u){x.metalness.value=u.metalness,u.metalnessMap&&(x.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,x.metalnessMapTransform)),x.roughness.value=u.roughness,u.roughnessMap&&(x.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,x.roughnessMapTransform)),u.envMap&&(x.envMapIntensity.value=u.envMapIntensity)}function g(x,u,b){x.ior.value=u.ior,u.sheen>0&&(x.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),x.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(x.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,x.sheenColorMapTransform)),u.sheenRoughnessMap&&(x.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,x.sheenRoughnessMapTransform))),u.clearcoat>0&&(x.clearcoat.value=u.clearcoat,x.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(x.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,x.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(x.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===En&&x.clearcoatNormalScale.value.negate())),u.dispersion>0&&(x.dispersion.value=u.dispersion),u.iridescence>0&&(x.iridescence.value=u.iridescence,x.iridescenceIOR.value=u.iridescenceIOR,x.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(x.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,x.iridescenceMapTransform)),u.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),u.transmission>0&&(x.transmission.value=u.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(x.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,x.transmissionMapTransform)),x.thickness.value=u.thickness,u.thicknessMap&&(x.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=u.attenuationDistance,x.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(x.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(x.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=u.specularIntensity,x.specularColor.value.copy(u.specularColor),u.specularColorMap&&(x.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,x.specularColorMapTransform)),u.specularIntensityMap&&(x.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,u){u.matcap&&(x.matcap.value=u.matcap)}function m(x,u){let b=t.get(u).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ny(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(b,y){let M=y.program;i.uniformBlockBinding(b,M)}function c(b,y){let M=r[b.id];M===void 0&&(p(b),M=l(b),r[b.id]=M,b.addEventListener("dispose",x));let v=y.program;i.updateUBOMapping(b,v);let E=t.render.frame;s[b.id]!==E&&(f(b),s[b.id]=E)}function l(b){let y=d();b.__bindingPointIndex=y;let M=n.createBuffer(),v=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let y=r[b.id],M=b.uniforms,v=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,_=M.length;E<_;E++){let T=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,w=T.length;S<w;S++){let C=T[S];if(g(C,E,S,v)===!0){let I=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],U=0;for(let H=0;H<D.length;H++){let B=D[H],tt=m(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,I+U,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,U),U+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(b,y,M,v){let E=b.value,_=y+"_"+M;if(v[_]===void 0)return typeof E=="number"||typeof E=="boolean"?v[_]=E:v[_]=E.clone(),!0;{let T=v[_];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return v[_]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function p(b){let y=b.uniforms,M=0,v=16;for(let _=0,T=y.length;_<T;_++){let S=Array.isArray(y[_])?y[_]:[y[_]];for(let w=0,C=S.length;w<C;w++){let I=S[w],D=Array.isArray(I.value)?I.value:[I.value];for(let U=0,H=D.length;U<H;U++){let B=D[U],tt=m(B),W=M%v,ot=W%tt.boundary,ft=W+ot;M+=ot,ft!==0&&v-ft<tt.storage&&(M+=v-ft),I.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=tt.storage}}}let E=M%v;return E>0&&(M+=v-E),b.__size=M,b.__cache={},this}function m(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function x(b){let y=b.target;y.removeEventListener("dispose",x);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function u(){for(let b in r)n.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:h,update:c,dispose:u}}var Sh=class{constructor(t={}){let{canvas:e=dp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let p=new Uint32Array(4),m=new Int32Array(4),x=null,u=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,v=!1;this._outputColorSpace=ni;let E=0,_=0,T=null,S=-1,w=null,C=new qe,I=new qe,D=null,U=new he(0),H=0,B=e.width,tt=e.height,W=1,ot=null,ft=null,bt=new qe(0,0,B,tt),qt=new qe(0,0,B,tt),Wt=!1,me=new ka,re=!1,$=!1,nt=new Le,k=new z,G=new qe,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function Lt(){return T===null?W:1}let L=i;function ce(R,F){return e.getContext(R,F)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",st,!1),L===null){let F="webgl2";if(L=ce(F,R),L===null)throw ce(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Nt,Mt,_t,ie,yt,Zt,Pe,fe,P,A,V,j,it,Z,Dt,lt,Ct,Pt,at,gt,Vt,It,pt,$t;function N(){Nt=new _x(L),Nt.init(),It=new $b(L,Nt),Mt=new dx(L,Nt,t,It),_t=new Kb(L,Nt),Mt.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),ie=new Sx(L),yt=new zb,Zt=new Jb(L,Nt,_t,yt,Mt,It,ie),Pe=new mx(M),fe=new yx(M),P=new R1(L),pt=new ux(L,P),A=new vx(L,P,ie,pt),V=new Tx(L,A,P,ie),at=new wx(L,Mt,Zt),lt=new px(yt),j=new Nb(M,Pe,fe,Nt,Mt,pt,lt),it=new ey(M,yt),Z=new Ob,Dt=new Wb(Nt),Pt=new hx(M,Pe,fe,_t,V,g,h),Ct=new Yb(M,V,Mt),$t=new ny(L,ie,Mt,_t),gt=new fx(L,Nt,ie),Vt=new Mx(L,Nt,ie),ie.programs=j.programs,M.capabilities=Mt,M.extensions=Nt,M.properties=yt,M.renderLists=Z,M.shadowMap=Ct,M.state=_t,M.info=ie}N();let ct=new W0(M,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=Nt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Nt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(B,tt,!1))},this.getSize=function(R){return R.set(B,tt)},this.setSize=function(R,F,q=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,tt=F,e.width=Math.floor(R*W),e.height=Math.floor(F*W),q===!0&&(e.style.width=R+"px",e.style.height=F+"px"),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(B*W,tt*W).floor()},this.setDrawingBufferSize=function(R,F,q){B=R,tt=F,W=q,e.width=Math.floor(R*q),e.height=Math.floor(F*q),this.setViewport(0,0,R,F)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(bt)},this.setViewport=function(R,F,q,Y){R.isVector4?bt.set(R.x,R.y,R.z,R.w):bt.set(R,F,q,Y),_t.viewport(C.copy(bt).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(qt)},this.setScissor=function(R,F,q,Y){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,F,q,Y),_t.scissor(I.copy(qt).multiplyScalar(W).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(R){_t.setScissorTest(Wt=R)},this.setOpaqueSort=function(R){ot=R},this.setTransparentSort=function(R){ft=R},this.getClearColor=function(R){return R.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(R=!0,F=!0,q=!0){let Y=0;if(R){let O=!1;if(T!==null){let rt=T.texture.format;O=rt===Wl||rt===Gl||rt===Hl}if(O){let rt=T.texture.type,mt=rt===ji||rt===tr||rt===Po||rt===Lo||rt===Bl||rt===Vl,wt=Pt.getClearColor(),vt=Pt.getClearAlpha(),Bt=wt.r,Gt=wt.g,zt=wt.b;mt?(p[0]=Bt,p[1]=Gt,p[2]=zt,p[3]=vt,L.clearBufferuiv(L.COLOR,0,p)):(m[0]=Bt,m[1]=Gt,m[2]=zt,m[3]=vt,L.clearBufferiv(L.COLOR,0,m))}else Y|=L.COLOR_BUFFER_BIT}F&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Pt.dispose(),Z.dispose(),Dt.dispose(),yt.dispose(),Pe.dispose(),fe.dispose(),V.dispose(),pt.dispose(),$t.dispose(),j.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",ki),ct.removeEventListener("sessionend",uf),cr.stop()};function ht(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=ie.autoReset,F=Ct.enabled,q=Ct.autoUpdate,Y=Ct.needsUpdate,O=Ct.type;N(),ie.autoReset=R,Ct.enabled=F,Ct.autoUpdate=q,Ct.needsUpdate=Y,Ct.type=O}function st(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){let F=R.target;F.removeEventListener("dispose",et),Et(F)}function Et(R){Kt(R),yt.remove(R)}function Kt(R){let F=yt.get(R).programs;F!==void 0&&(F.forEach(function(q){j.releaseProgram(q)}),R.isShaderMaterial&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,q,Y,O,rt){F===null&&(F=ut);let mt=O.isMesh&&O.matrixWorld.determinant()<0,wt=Am(R,F,q,Y,O);_t.setMaterial(Y,mt);let vt=q.index,Bt=1;if(Y.wireframe===!0){if(vt=A.getWireframeAttribute(q),vt===void 0)return;Bt=2}let Gt=q.drawRange,zt=q.attributes.position,te=Gt.start*Bt,_e=(Gt.start+Gt.count)*Bt;rt!==null&&(te=Math.max(te,rt.start*Bt),_e=Math.min(_e,(rt.start+rt.count)*Bt)),vt!==null?(te=Math.max(te,0),_e=Math.min(_e,vt.count)):zt!=null&&(te=Math.max(te,0),_e=Math.min(_e,zt.count));let Xe=_e-te;if(Xe<0||Xe===1/0)return;pt.setup(O,Y,wt,q,vt);let Ae,Se=gt;if(vt!==null&&(Ae=P.get(vt),Se=Vt,Se.setIndex(Ae)),O.isMesh)Y.wireframe===!0?(_t.setLineWidth(Y.wireframeLinewidth*Lt()),Se.setMode(L.LINES)):Se.setMode(L.TRIANGLES);else if(O.isLine){let Ot=Y.linewidth;Ot===void 0&&(Ot=1),_t.setLineWidth(Ot*Lt()),O.isLineSegments?Se.setMode(L.LINES):O.isLineLoop?Se.setMode(L.LINE_LOOP):Se.setMode(L.LINE_STRIP)}else O.isPoints?Se.setMode(L.POINTS):O.isSprite&&Se.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)To("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))Se.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ot=O._multiDrawStarts,Fe=O._multiDrawCounts,le=O._multiDrawCount,Jn=vt?P.get(vt).bytesPerElement:1,qr=yt.get(Y).currentProgram.getUniforms();for(let $n=0;$n<le;$n++)qr.setValue(L,"_gl_DrawID",$n),Se.render(Ot[$n]/Jn,Fe[$n])}else if(O.isInstancedMesh)Se.renderInstances(te,Xe,O.count);else if(q.isInstancedBufferGeometry){let Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Fe=Math.min(q.instanceCount,Ot);Se.renderInstances(te,Xe,Fe)}else Se.render(te,Xe)};function Te(R,F,q){R.transparent===!0&&R.side===Ji&&R.forceSinglePass===!1?(R.side=En,R.needsUpdate=!0,pc(R,F,q),R.side=xs,R.needsUpdate=!0,pc(R,F,q),R.side=Ji):pc(R,F,q)}this.compile=function(R,F,q=null){q===null&&(q=R),u=Dt.get(q),u.init(F),y.push(u),q.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),R!==q&&R.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),u.setupLights();let Y=new Set;return R.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let rt=O.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){let wt=rt[mt];Te(wt,q,O),Y.add(wt)}else Te(rt,q,O),Y.add(rt)}),u=y.pop(),Y},this.compileAsync=function(R,F,q=null){let Y=this.compile(R,F,q);return new Promise(O=>{function rt(){if(Y.forEach(function(mt){yt.get(mt).currentProgram.isReady()&&Y.delete(mt)}),Y.size===0){O(R);return}setTimeout(rt,10)}Nt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let de=null;function os(R){de&&de(R)}function ki(){cr.stop()}function uf(){cr.start()}let cr=new Vp;cr.setAnimationLoop(os),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(R){de=R,ct.setAnimationLoop(R),R===null?cr.stop():cr.start()},ct.addEventListener("sessionstart",ki),ct.addEventListener("sessionend",uf),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,F,T),u=Dt.get(R,y.length),u.init(F),y.push(u),nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),me.setFromProjectionMatrix(nt,Di,F.reversedDepth),$=this.localClippingEnabled,re=lt.init(this.clippingPlanes,$),x=Z.get(R,b.length),x.init(),b.push(x),ct.enabled===!0&&ct.isPresenting===!0){let rt=M.xr.getDepthSensingMesh();rt!==null&&eu(rt,F,-1/0,M.sortObjects)}eu(R,F,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(ot,ft),Ut=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ut&&Pt.addToRenderList(x,R),this.info.render.frame++,re===!0&&lt.beginShadows();let q=u.state.shadowsArray;Ct.render(q,R,F),re===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=x.opaque,O=x.transmissive;if(u.setupLights(),F.isArrayCamera){let rt=F.cameras;if(O.length>0)for(let mt=0,wt=rt.length;mt<wt;mt++){let vt=rt[mt];df(Y,O,R,vt)}Ut&&Pt.render(R);for(let mt=0,wt=rt.length;mt<wt;mt++){let vt=rt[mt];ff(x,R,vt,vt.viewport)}}else O.length>0&&df(Y,O,R,F),Ut&&Pt.render(R),ff(x,R,F);T!==null&&_===0&&(Zt.updateMultisampleRenderTarget(T),Zt.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(M,R,F),pt.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(u=y[y.length-1],re===!0&&lt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function eu(R,F,q,Y){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||me.intersectsSprite(R)){Y&&G.setFromMatrixPosition(R.matrixWorld).applyMatrix4(nt);let mt=V.update(R),wt=R.material;wt.visible&&x.push(R,mt,wt,q,G.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||me.intersectsObject(R))){let mt=V.update(R),wt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),G.copy(R.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),G.copy(mt.boundingSphere.center)),G.applyMatrix4(R.matrixWorld).applyMatrix4(nt)),Array.isArray(wt)){let vt=mt.groups;for(let Bt=0,Gt=vt.length;Bt<Gt;Bt++){let zt=vt[Bt],te=wt[zt.materialIndex];te&&te.visible&&x.push(R,mt,te,q,G.z,zt)}}else wt.visible&&x.push(R,mt,wt,q,G.z,null)}}let rt=R.children;for(let mt=0,wt=rt.length;mt<wt;mt++)eu(rt[mt],F,q,Y)}function ff(R,F,q,Y){let O=R.opaque,rt=R.transmissive,mt=R.transparent;u.setupLightsView(q),re===!0&&lt.setGlobalState(M.clippingPlanes,q),Y&&_t.viewport(C.copy(Y)),O.length>0&&dc(O,F,q),rt.length>0&&dc(rt,F,q),mt.length>0&&dc(mt,F,q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function df(R,F,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Y.id]===void 0&&(u.state.transmissionRenderTarget[Y.id]=new gi(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?Io:ji,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let rt=u.state.transmissionRenderTarget[Y.id],mt=Y.viewport||C;rt.setSize(mt.z*M.transmissionResolutionScale,mt.w*M.transmissionResolutionScale);let wt=M.getRenderTarget(),vt=M.getActiveCubeFace(),Bt=M.getActiveMipmapLevel();M.setRenderTarget(rt),M.getClearColor(U),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),Ut&&Pt.render(q);let Gt=M.toneMapping;M.toneMapping=vs;let zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),u.setupLightsView(Y),re===!0&&lt.setGlobalState(M.clippingPlanes,Y),dc(R,q,Y),Zt.updateMultisampleRenderTarget(rt),Zt.updateRenderTargetMipmap(rt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let _e=0,Xe=F.length;_e<Xe;_e++){let Ae=F[_e],Se=Ae.object,Ot=Ae.geometry,Fe=Ae.material,le=Ae.group;if(Fe.side===Ji&&Se.layers.test(Y.layers)){let Jn=Fe.side;Fe.side=En,Fe.needsUpdate=!0,pf(Se,q,Y,Ot,Fe,le),Fe.side=Jn,Fe.needsUpdate=!0,te=!0}}te===!0&&(Zt.updateMultisampleRenderTarget(rt),Zt.updateRenderTargetMipmap(rt))}M.setRenderTarget(wt,vt,Bt),M.setClearColor(U,H),zt!==void 0&&(Y.viewport=zt),M.toneMapping=Gt}function dc(R,F,q){let Y=F.isScene===!0?F.overrideMaterial:null;for(let O=0,rt=R.length;O<rt;O++){let mt=R[O],wt=mt.object,vt=mt.geometry,Bt=mt.group,Gt=mt.material;Gt.allowOverride===!0&&Y!==null&&(Gt=Y),wt.layers.test(q.layers)&&pf(wt,F,q,vt,Gt,Bt)}}function pf(R,F,q,Y,O,rt){R.onBeforeRender(M,F,q,Y,O,rt),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),O.onBeforeRender(M,F,q,Y,R,rt),O.transparent===!0&&O.side===Ji&&O.forceSinglePass===!1?(O.side=En,O.needsUpdate=!0,M.renderBufferDirect(q,F,Y,O,R,rt),O.side=xs,O.needsUpdate=!0,M.renderBufferDirect(q,F,Y,O,R,rt),O.side=Ji):M.renderBufferDirect(q,F,Y,O,R,rt),R.onAfterRender(M,F,q,Y,O,rt)}function pc(R,F,q){F.isScene!==!0&&(F=ut);let Y=yt.get(R),O=u.state.lights,rt=u.state.shadowsArray,mt=O.state.version,wt=j.getParameters(R,O.state,rt,F,q),vt=j.getProgramCacheKey(wt),Bt=Y.programs;Y.environment=R.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(R.isMeshStandardMaterial?fe:Pe).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Bt===void 0&&(R.addEventListener("dispose",et),Bt=new Map,Y.programs=Bt);let Gt=Bt.get(vt);if(Gt!==void 0){if(Y.currentProgram===Gt&&Y.lightsStateVersion===mt)return gf(R,wt),Gt}else wt.uniforms=j.getUniforms(R),R.onBeforeCompile(wt,M),Gt=j.acquireProgram(wt,vt),Bt.set(vt,Gt),Y.uniforms=wt.uniforms;let zt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=lt.uniform),gf(R,wt),Y.needsLights=Rm(R),Y.lightsStateVersion=mt,Y.needsLights&&(zt.ambientLightColor.value=O.state.ambient,zt.lightProbe.value=O.state.probe,zt.directionalLights.value=O.state.directional,zt.directionalLightShadows.value=O.state.directionalShadow,zt.spotLights.value=O.state.spot,zt.spotLightShadows.value=O.state.spotShadow,zt.rectAreaLights.value=O.state.rectArea,zt.ltc_1.value=O.state.rectAreaLTC1,zt.ltc_2.value=O.state.rectAreaLTC2,zt.pointLights.value=O.state.point,zt.pointLightShadows.value=O.state.pointShadow,zt.hemisphereLights.value=O.state.hemi,zt.directionalShadowMap.value=O.state.directionalShadowMap,zt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,zt.spotShadowMap.value=O.state.spotShadowMap,zt.spotLightMatrix.value=O.state.spotLightMatrix,zt.spotLightMap.value=O.state.spotLightMap,zt.pointShadowMap.value=O.state.pointShadowMap,zt.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Gt,Y.uniformsList=null,Gt}function mf(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=zo.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function gf(R,F){let q=yt.get(R);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Am(R,F,q,Y,O){F.isScene!==!0&&(F=ut),Zt.resetTextureUnits();let rt=F.fog,mt=Y.isMeshStandardMaterial?F.environment:null,wt=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ar,vt=(Y.isMeshStandardMaterial?fe:Pe).get(Y.envMap||mt),Bt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Gt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),zt=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,_e=!!q.morphAttributes.color,Xe=vs;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Xe=M.toneMapping);let Ae=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Se=Ae!==void 0?Ae.length:0,Ot=yt.get(Y),Fe=u.state.lights;if(re===!0&&($===!0||R!==w)){let Dn=R===w&&Y.id===S;lt.setState(Y,R,Dn)}let le=!1;Y.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Fe.state.version||Ot.outputColorSpace!==wt||O.isBatchedMesh&&Ot.batching===!1||!O.isBatchedMesh&&Ot.batching===!0||O.isBatchedMesh&&Ot.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ot.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ot.instancing===!1||!O.isInstancedMesh&&Ot.instancing===!0||O.isSkinnedMesh&&Ot.skinning===!1||!O.isSkinnedMesh&&Ot.skinning===!0||O.isInstancedMesh&&Ot.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ot.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ot.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ot.instancingMorph===!1&&O.morphTexture!==null||Ot.envMap!==vt||Y.fog===!0&&Ot.fog!==rt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==lt.numPlanes||Ot.numIntersection!==lt.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==Gt||Ot.morphTargets!==zt||Ot.morphNormals!==te||Ot.morphColors!==_e||Ot.toneMapping!==Xe||Ot.morphTargetsCount!==Se)&&(le=!0):(le=!0,Ot.__version=Y.version);let Jn=Ot.currentProgram;le===!0&&(Jn=pc(Y,F,O));let qr=!1,$n=!1,Xo=!1,Oe=Jn.getUniforms(),ci=Ot.uniforms;if(_t.useProgram(Jn.program)&&(qr=!0,$n=!0,Xo=!0),Y.id!==S&&(S=Y.id,$n=!0),qr||w!==R){_t.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Oe.setValue(L,"projectionMatrix",R.projectionMatrix),Oe.setValue(L,"viewMatrix",R.matrixWorldInverse);let Bn=Oe.map.cameraPosition;Bn!==void 0&&Bn.setValue(L,k.setFromMatrixPosition(R.matrixWorld)),Mt.logarithmicDepthBuffer&&Oe.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Oe.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,$n=!0,Xo=!0)}if(O.isSkinnedMesh){Oe.setOptional(L,O,"bindMatrix"),Oe.setOptional(L,O,"bindMatrixInverse");let Dn=O.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Oe.setValue(L,"boneTexture",Dn.boneTexture,Zt))}O.isBatchedMesh&&(Oe.setOptional(L,O,"batchingTexture"),Oe.setValue(L,"batchingTexture",O._matricesTexture,Zt),Oe.setOptional(L,O,"batchingIdTexture"),Oe.setValue(L,"batchingIdTexture",O._indirectTexture,Zt),Oe.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Oe.setValue(L,"batchingColorTexture",O._colorsTexture,Zt));let li=q.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&at.update(O,q,Jn),($n||Ot.receiveShadow!==O.receiveShadow)&&(Ot.receiveShadow=O.receiveShadow,Oe.setValue(L,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ci.envMap.value=vt,ci.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(ci.envMapIntensity.value=F.environmentIntensity),$n&&(Oe.setValue(L,"toneMappingExposure",M.toneMappingExposure),Ot.needsLights&&Cm(ci,Xo),rt&&Y.fog===!0&&it.refreshFogUniforms(ci,rt),it.refreshMaterialUniforms(ci,Y,W,tt,u.state.transmissionRenderTarget[R.id]),zo.upload(L,mf(Ot),ci,Zt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(zo.upload(L,mf(Ot),ci,Zt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Oe.setValue(L,"center",O.center),Oe.setValue(L,"modelViewMatrix",O.modelViewMatrix),Oe.setValue(L,"normalMatrix",O.normalMatrix),Oe.setValue(L,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Dn=Y.uniformsGroups;for(let Bn=0,nu=Dn.length;Bn<nu;Bn++){let lr=Dn[Bn];$t.update(lr,Jn),$t.bind(lr,Jn)}}return Jn}function Cm(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function Rm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,F,q){let Y=yt.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),yt.get(R.texture).__webglTexture=F,yt.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,F){let q=yt.get(R);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0};let Pm=L.createFramebuffer();this.setRenderTarget=function(R,F=0,q=0){T=R,E=F,_=q;let Y=!0,O=null,rt=!1,mt=!1;if(R){let vt=yt.get(R);if(vt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(vt.__webglFramebuffer===void 0)Zt.setupRenderTarget(R);else if(vt.__hasExternalTextures)Zt.rebindTextures(R,yt.get(R.texture).__webglTexture,yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let zt=R.depthTexture;if(vt.__boundDepthTexture!==zt){if(zt!==null&&yt.has(zt)&&(R.width!==zt.image.width||R.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(R)}}let Bt=R.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(mt=!0);let Gt=yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?O=Gt[F][q]:O=Gt[F],rt=!0):R.samples>0&&Zt.useMultisampledRTT(R)===!1?O=yt.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[q]:O=Gt,C.copy(R.viewport),I.copy(R.scissor),D=R.scissorTest}else C.copy(bt).multiplyScalar(W).floor(),I.copy(qt).multiplyScalar(W).floor(),D=Wt;if(q!==0&&(O=Pm),_t.bindFramebuffer(L.FRAMEBUFFER,O)&&Y&&_t.drawBuffers(R,O),_t.viewport(C),_t.scissor(I),_t.setScissorTest(D),rt){let vt=yt.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,vt.__webglTexture,q)}else if(mt){let vt=F;for(let Bt=0;Bt<R.textures.length;Bt++){let Gt=yt.get(R.textures[Bt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Bt,Gt.__webglTexture,q,vt)}}else if(R!==null&&q!==0){let vt=yt.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vt.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(R,F,q,Y,O,rt,mt,wt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&mt!==void 0&&(vt=vt[mt]),vt){_t.bindFramebuffer(L.FRAMEBUFFER,vt);try{let Bt=R.textures[wt],Gt=Bt.format,zt=Bt.type;if(!Mt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-Y&&q>=0&&q<=R.height-O&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+wt),L.readPixels(F,q,Y,O,It.convert(Gt),It.convert(zt),rt))}finally{let Bt=T!==null?yt.get(T).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,F,q,Y,O,rt,mt,wt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&mt!==void 0&&(vt=vt[mt]),vt)if(F>=0&&F<=R.width-Y&&q>=0&&q<=R.height-O){_t.bindFramebuffer(L.FRAMEBUFFER,vt);let Bt=R.textures[wt],Gt=Bt.format,zt=Bt.type;if(!Mt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,te),L.bufferData(L.PIXEL_PACK_BUFFER,rt.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+wt),L.readPixels(F,q,Y,O,It.convert(Gt),It.convert(zt),0);let _e=T!==null?yt.get(T).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,_e);let Xe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await pp(L,Xe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,te),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,rt),L.deleteBuffer(te),L.deleteSync(Xe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,F=null,q=0){let Y=Math.pow(2,-q),O=Math.floor(R.image.width*Y),rt=Math.floor(R.image.height*Y),mt=F!==null?F.x:0,wt=F!==null?F.y:0;Zt.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,mt,wt,O,rt),_t.unbindTexture()};let Im=L.createFramebuffer(),Lm=L.createFramebuffer();this.copyTextureToTexture=function(R,F,q=null,Y=null,O=0,rt=null){rt===null&&(O!==0?(To("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=O,O=0):rt=0);let mt,wt,vt,Bt,Gt,zt,te,_e,Xe,Ae=R.isCompressedTexture?R.mipmaps[rt]:R.image;if(q!==null)mt=q.max.x-q.min.x,wt=q.max.y-q.min.y,vt=q.isBox3?q.max.z-q.min.z:1,Bt=q.min.x,Gt=q.min.y,zt=q.isBox3?q.min.z:0;else{let li=Math.pow(2,-O);mt=Math.floor(Ae.width*li),wt=Math.floor(Ae.height*li),R.isDataArrayTexture?vt=Ae.depth:R.isData3DTexture?vt=Math.floor(Ae.depth*li):vt=1,Bt=0,Gt=0,zt=0}Y!==null?(te=Y.x,_e=Y.y,Xe=Y.z):(te=0,_e=0,Xe=0);let Se=It.convert(F.format),Ot=It.convert(F.type),Fe;F.isData3DTexture?(Zt.setTexture3D(F,0),Fe=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Zt.setTexture2DArray(F,0),Fe=L.TEXTURE_2D_ARRAY):(Zt.setTexture2D(F,0),Fe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let le=L.getParameter(L.UNPACK_ROW_LENGTH),Jn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),qr=L.getParameter(L.UNPACK_SKIP_PIXELS),$n=L.getParameter(L.UNPACK_SKIP_ROWS),Xo=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ae.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ae.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Bt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zt);let Oe=R.isDataArrayTexture||R.isData3DTexture,ci=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let li=yt.get(R),Dn=yt.get(F),Bn=yt.get(li.__renderTarget),nu=yt.get(Dn.__renderTarget);_t.bindFramebuffer(L.READ_FRAMEBUFFER,Bn.__webglFramebuffer),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,nu.__webglFramebuffer);for(let lr=0;lr<vt;lr++)Oe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(R).__webglTexture,O,zt+lr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(F).__webglTexture,rt,Xe+lr)),L.blitFramebuffer(Bt,Gt,mt,wt,te,_e,mt,wt,L.DEPTH_BUFFER_BIT,L.NEAREST);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||R.isRenderTargetTexture||yt.has(R)){let li=yt.get(R),Dn=yt.get(F);_t.bindFramebuffer(L.READ_FRAMEBUFFER,Im),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,Lm);for(let Bn=0;Bn<vt;Bn++)Oe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,li.__webglTexture,O,zt+Bn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,li.__webglTexture,O),ci?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dn.__webglTexture,rt,Xe+Bn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Dn.__webglTexture,rt),O!==0?L.blitFramebuffer(Bt,Gt,mt,wt,te,_e,mt,wt,L.COLOR_BUFFER_BIT,L.NEAREST):ci?L.copyTexSubImage3D(Fe,rt,te,_e,Xe+Bn,Bt,Gt,mt,wt):L.copyTexSubImage2D(Fe,rt,te,_e,Bt,Gt,mt,wt);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ci?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Fe,rt,te,_e,Xe,mt,wt,vt,Se,Ot,Ae.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Fe,rt,te,_e,Xe,mt,wt,vt,Se,Ae.data):L.texSubImage3D(Fe,rt,te,_e,Xe,mt,wt,vt,Se,Ot,Ae):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,rt,te,_e,mt,wt,Se,Ot,Ae.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,rt,te,_e,Ae.width,Ae.height,Se,Ae.data):L.texSubImage2D(L.TEXTURE_2D,rt,te,_e,mt,wt,Se,Ot,Ae);L.pixelStorei(L.UNPACK_ROW_LENGTH,le),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qr),L.pixelStorei(L.UNPACK_SKIP_ROWS,$n),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xo),rt===0&&F.generateMipmaps&&L.generateMipmap(Fe),_t.unbindTexture()},this.initRenderTarget=function(R){yt.get(R).__webglFramebuffer===void 0&&Zt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Zt.setTextureCube(R,0):R.isData3DTexture?Zt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Zt.setTexture2DArray(R,0):Zt.setTexture2D(R,0),_t.unbindTexture()},this.resetState=function(){E=0,_=0,T=null,_t.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function vn(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d")}var De=1,Ze=2,K=3,Kp=4,Q=5,Z0=6,Tt=7,Re=8,Oo=9,qp=new Ks,iy=new Ro(.5,10,7),sy=new Ha(.55,0),Yp=new Lr(.5,.5,1,12),ry=new ri,oy=new $s(.38,.12,7,20),ay=new z(0,1,0),Ss=new z,Zp=new Yt,q0=new Ui,cy=new xi,ly=new z,hy=new z,Y0=new Le,Ht=class{constructor(){J(this,"positions",[]);J(this,"normals",[]);J(this,"color",[]);J(this,"indices",[]);J(this,"uvs",[]);J(this,"root",new Le)}frame(t,e,i,r,s){let o=this.root;this.root=o.clone().multiply(new Le().makeRotationY(r).setPosition(t,e,i)),s(),this.root=o}shape(t,e,i,r,s,o,a,h,c=0,l=0,d=0,f=0,g){Number.isNaN(l)||q0.setFromEuler(cy.set(l,d,f,"YXZ")),Y0.compose(ly.set(e,i,r),q0,hy.set(s,o,a)).premultiply(this.root),Zp.getNormalMatrix(Y0);let{position:p,normal:m,uv:x}=t.attributes,u=this.positions.length/3,b=(h>>16)/255,y=(h>>8&255)/255,M=(h&255)/255;for(let v=0;v<p.count;v++)Ss.fromBufferAttribute(p,v).applyMatrix4(Y0),this.positions.push(Ss.x,Ss.y,Ss.z),Ss.fromBufferAttribute(m,v).applyNormalMatrix(Zp),this.normals.push(Ss.x,Ss.y,Ss.z),this.color.push(b,y,M,c),g?this.uvs.push(g[0]+x.getX(v)*g[2],g[1]+x.getY(v)*g[3]):this.uvs.push(0,0);if(t.index)for(let v=0;v<t.index.count;v++)this.indices.push(t.index.getX(v)+u);else for(let v=0;v<p.count;v++)this.indices.push(v+u)}b(t,e,i,r,s,o,a,h=0,c=0,l=0,d=0){this.shape(qp,t,e,i,r,s,o,a,h,c,l,d)}s(t,e,i,r,s,o,a,h=0,c=0,l=0,d=0){this.shape(iy,t,e,i,r,s,o,a,h,c,l,d)}r(t,e,i,r,s,o,a,h=0,c=0,l=0,d=0){this.shape(sy,t,e,i,r,s,o,a,h,c,l,d)}c(t,e,i,r,s,o,a,h=0,c=0,l=0,d=0){this.shape(Yp,t,e,i,r,s,o,a,h,c,l,d)}ring(t,e,i,r,s,o,a,h=0,c=0,l=0,d=0){this.shape(oy,t,e,i,r,s,o,a,h,c,l,d)}label(t,e,i,r,s,o,a=0,h=0){this.shape(ry,t,e,i,r,s,1,16777215,Z0,h,a,0,o)}line(t,e,i,r,s=0,o=!1){let a=Ss.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),h=a.length();q0.setFromUnitVectors(ay,a.normalize()),this.shape(o?qp:Yp,(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,i,h,i,r,s,NaN)}panel(t,e,i,r,s,o,a=0){let h=[t,e,i,r].map(d=>new z(...d).applyMatrix4(this.root)),c=h[1].clone().sub(h[0]).cross(h[2].clone().sub(h[0])).normalize();c.dot(new z(...s).transformDirection(this.root))<0&&(c.negate(),h.reverse());let l=this.positions.length/3;for(let d of h)this.positions.push(d.x,d.y,d.z),this.normals.push(c.x,c.y,c.z),this.color.push((o>>16)/255,(o>>8&255)/255,(o&255)/255,a),this.uvs.push(0,0);this.indices.push(l,l+1,l+2,l,l+2,l+3)}mesh(t){let e=new Ve;return e.setAttribute("position",new ee(this.positions,3)),e.setAttribute("normal",new ee(this.normals,3)),e.setAttribute("coat",new ee(this.color,4)),e.setAttribute("uv",new ee(this.uvs,2)),e.setIndex(this.indices),new hn(e,t)}};function Jp(n=512){let t=cn(714),e=new Uint8Array(n*n*4),i=new Float32Array(n*n);for(let s=4;s<=n;s*=2){let o=Float32Array.from({length:s*s},()=>t()-.5);for(let a=0;a<n*n;a++){let h=a%n*s/n,c=Math.floor(a/n)*s/n,l=Math.floor(h),d=Math.floor(c),f=h-l,g=c-d,p=(l+1)%s,m=(d+1)%s;i[a]+=((o[l+d*s]*(1-f)+o[p+d*s]*f)*(1-g)+(o[l+m*s]*(1-f)+o[p+m*s]*f)*g)*Math.pow(4/s,.44)}}for(let s=0;s<n*n;s++)e[s*4]=Math.max(0,Math.min(255,128+i[s]*154)),e[s*4+1]=t()*255,e[s*4+2]=t()*255,e[s*4+3]=255;let r=new Oa(e,n,n);return r.wrapS=r.wrapT=So,r.generateMipmaps=!0,r.minFilter=$i,r.magFilter=ii,r.needsUpdate=!0,r}function uy(){let n=vn(1024,1024);n.fillStyle="white",n.fillRect(0,0,1024,1024),n.scale(16,16),n.translate(32,36),n.shadowColor="black",n.shadowBlur=18,n.fillStyle="#111";for(let e of Xi)n.fillRect(e.x-e.w*.48,e.z-e.d*.48,e.w*.96,e.d*.96);n.shadowBlur=8;for(let e of Xi)n.fillRect(e.x-e.w*.44,e.z-e.d*.44,e.w*.88,e.d*.88);let t=new Qe(n.canvas);return t.flipY=!1,t}function fy(){let n=vn(512,512);n.fillStyle="#000",n.fillRect(0,0,512,512),n.scale(8,8),n.translate(32,36),n.globalCompositeOperation="lighter";function t(i,r,s,o){let a=n.createRadialGradient(i,r,0,i,r,s);a.addColorStop(0,o),a.addColorStop(.43,o+"95"),a.addColorStop(1,o+"00"),n.fillStyle=a,n.fillRect(i-s,r-s,s*2,s*2)}for(let i of[-17.03,-11.57])for(let r of[-2,6.15])t(i,r,4.9,"#ca7e48");for(let i of[-18.5,-14.25,-10])t(i,2,4.2,"#24b7b1");for(let i of[-6.65,-2.96,.73])t(14.24,i,5.95,"#c58540");for(let i of[-21.25,-16.88,-12.65])for(let r of[12.5,17.7,24.55])t(r,i,5.25,"#5383a3");for(let i of[10.8,14.25,17.7])t(-i,-12,4.3,"#d77443"),t(-i,16,4.1,"#d89e46"),t(i,11,4.1,"#49a573");for(let i of[-1,1]){for(let r of[-14,-7,1,9,15])t(26*i,r,5.1,r>0?"#c5843e":"#406281");t(22.74,-3.2+1.44*i,4.8,"#175388")}for(let i of[11.5,15.9])t(i,6.62,4.56,"#83c5b1"),t(i,15.37,4.21,"#bd813e");for(let i of[-16.52,-12.11])t(i,10.7,4.7,"#dc9e61"),t(i,20.21,4.72,"#6f9ebc"),t(i,24.24,4.1,"#657e92");t(-14.3,7.91,2.4,"#4bacc0"),t(-14.3,7.65,1.21,"#f79841"),t(4.4,5.2,3.25,"#d39e53"),t(-4.9,-21.3,3,"#ab8042");let e=new Qe(n.canvas);return e.flipY=!1,e}var dy=[[6.1,5.6,7.35,8,1.28,.9,.45,0],[-6.1,5.6,-2,9,1.6,.95,.48,0],[6.1,5.6,-10.1,9,1.26,.79,.42,0],[-6.1,5.6,-18.6,9,1.2,.84,.41,0],[-6.1,5.6,15,9,.56,.76,1,0],[6.1,5.6,-26,9,.65,.9,1,0],[-3.65,2,-7.2,8,2.8,.89,.16,1],[4.9,2,18.5,7,2.5,.82,.14,1],[4.35,1.15,5,5,1.28,1.03,.6,0],[-4.9,1.15,-21.4,5,1,.77,.38,0],[8.45,4.2,-3,8,1.62,.21,.085,0],[-8.4,3.65,4,8,.08,1,1.14,0],[0,2,-30.5,6,1.6,.1,.06,0]],py=`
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
}`,my=`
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
    ${dy.map(([n,t,e,i,r,s,o,a])=>`light+=lamp(vec3(${n},${t},${e}),${i}.0,vec3(${r},${s},${o})${a?"*flick":""},n,v,shine);`).join(`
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
}`;function $p(n,t,e){return new ye({vertexShader:py,fragmentShader:my,uniforms:{noiseMap:{value:t},ao:{value:uy()},spill:{value:fy()},atlas:{value:n},mirror:{value:e},reflectOn:{value:1},wet:{value:1},flash:{value:0},hand:{value:0},t:{value:0},pulse:{value:new z}}})}function jp(n){let t=new ye({side:En,depthWrite:!1,uniforms:{noiseMap:{value:n}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D noiseMap;varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec2 st=d.xz/max(.05,d.y+.18);
      float n=texture2D(noiseMap,st*.18).r+.3*texture2D(noiseMap,st*.58).r;
      vec3 a=mix(vec3(.58,.64,.7),vec3(.073,.115,.2),smoothstep(.0,.95,d.y));
      gl_FragColor=vec4(a*(.74+n*.32),1.);
    }`}),e=new hn(new Ro(104,32,18),t);return e.renderOrder=-1,e}var gy={D:"M0 0 H50 L66 14 V104 L51 120 H0Z M23 21 V99 H39 L43 95 V25 L39 21Z",E:"M0 0 H58 V22 H23 V48 H52 V69 H23 V98 H59 V120 H0Z",A:"M13 0 H56 L70 120 H46 L44 95 H24 L22 120 H-1Z M29 74 H41 L36 21 H34Z",C:"M14 0 H52 L66 14 V44 H42 V25 L38 21 H27 L23 25 V95 L27 99 H38 L42 95 V74 H66 V106 L52 120 H14 L0 106 V14Z",U:"M0 0 H23 V94 L28 99 H38 L43 94 V0 H66 V106 L52 120 H14 L0 106Z",R:"M0 0 H52 L66 14 V53 L55 64 L66 74 V120 H43 V80 L37 74 H23 V120 H0Z M23 21 V53 H38 L43 48 V25 L39 21Z",N:"M0 0 H24 L45 66 L43 0 H65 V120 H41 L20 53 L22 120 H0Z",T:"M0 0 H64 V22 H44 V120 H20 V22 H0Z"};function Qp(n,t=!1){let e=n.getContext("2d"),i=cn(344);n.width=t?780:1560,n.height=t?403:806,e.scale(t?1.5:3,t?1.5:3);function r(a,h,c){e.save(),e.translate(1,h),e.scale(c,1),e.fillStyle="#eae8d9";for(let l of a)e.fill(new Path2D(gy[l]),"evenodd"),e.translate(l==="E"?66:l==="A"?77:73,0);e.restore()}r("DEAD",6,1.08),r("CURRENT",137,1.032),e.fillStyle="#ff632e",e.fill(new Path2D("M365 1 H409 L369 49 L399 46 L324 133 L347 74 L320 76Z")),e.globalCompositeOperation="destination-out";for(let a=0;a<(t?6500:35e3);a++){let h=i()*520,c=i()*262;e.fillStyle="rgba(0,0,0,"+(.09+i()**3*.82)+")";let l=i()**7+.15;if(e.fillRect(h,c,l,l*i()*2),a%97===0){e.fillRect(h,c,i()*29,.34);for(let d=0;d<19;d++)e.fillRect(h+i()*11,c+i()*2,.9,.56)}}for(let a=0;a<26;a++){e.strokeStyle="rgba(0,0,0,.68)",e.lineWidth=.4+i()*.7;let h=i()*510,c=i()*247;e.beginPath(),e.moveTo(h,c);for(let l=0;l<6;l++)h+=i()*3-2.5,c+=i()*3,e.lineTo(h,c);e.stroke()}let s=vn(160,160),o=s.createImageData(160,160);for(let a=0;a<o.data.length;a+=4){let h=i()*255;o.data[a]=o.data[a+1]=o.data[a+2]=h,o.data[a+3]=255}s.putImageData(o,0,0),document.documentElement.style.setProperty("--grit","url("+s.canvas.toDataURL()+")")}var ko=2369332,Th=4674141,xy=7565927,tm=3161666,Eh=1119771,by=new z(0,1,0),es=n=>{let t=Ye(n,0,1);return t*t*(3-2*t)},Ah=class{constructor(t,e){J(this,"root",new Ie);J(this,"bent");J(this,"open");J(this,"sleeve");J(this,"anchor",new z);J(this,"axis",new z);J(this,"side");this.side=e;let i=s=>{let o=new Ht;o.s(0,0,-.023,.139,.098,.144,ko,Tt),o.s(0,.029,-.026,.13,.072,.121,Th,Tt),o.b(0,.061,-.023,.062,.008,.05,ko,Tt,.04),o.b(-.004*e,.066,-.025,.027,.005,.01,13996864);for(let a=0;a<4;a++){let h=(a-1.5)*.031*e,c=[.88,1,.96,.81][a];if(o.s(h,.04,-.076,.036,.057,.061,Eh,Tt),o.s(h,.054,-.071,.029,.032,.043,5200225,0,-.24),s)o.s(h,.009,-.091,.036,.091*c,.051,ko,Tt,-.13),o.s(h,-.035,-.074,.035,.038,.067,Th,Tt,.45),o.b(h,.025,-.115,.026,.007,.005,xy,Tt);else{let l=.092*c;o.s(h,.031,-.052-l*.62,.034,.042,l,Th,Tt,-.12),o.s(h,.002,-.061-l,.032,.059,.037,ko,Tt,.48),o.s(h,.043,-.059-l*.79,.029,.017,.024,Eh,Tt)}}return o.s(-.057*e,-.017,-.038,.052,.069,.094,Th,Tt,.34,.19*e),o.s((s?-.04:-.079)*e,-.039,-.067,.044,.046,.073,ko,Tt,.22,(s?-.81:.34)*e),o.c(0,0,.027,.126,.057,.126,Eh,Tt,Math.PI/2),o.c(0,0,.01,.13,.012,.13,5792102,Tt,Math.PI/2),o.b(0,.062,.029,.079,.012,.035,2436144,Tt),o.b(.013*e,.071,.029,.029,.006,.014,15302976,Q),o.mesh(t)};this.bent=i(!0),this.open=i(!1),this.root.add(this.bent,this.open);let r=new Ht;r.c(0,.5,0,.158,1,.158,tm,Tt);for(let s of[.07,.14,.39,.55,.77])r.s(0,s,0,.176,.094,.173,tm,Tt,.12*e);r.c(0,.899,0,.151,.155,.151,Eh,Tt),r.c(0,.856,0,.154,.03,.154,8409913,Tt),r.c(0,.99,0,.128,.05,.128,ko,Tt),this.sleeve=r.mesh(t),this.hide()}hide(){this.root.visible=this.sleeve.visible=!1}pose(t,e,i,r,s,o,a){this.root.visible=this.sleeve.visible=!0,this.bent.visible=r,this.open.visible=!r,this.root.position.set(t,e,i),this.root.rotation.set(s,o,a,"YXZ"),this.anchor.set(this.side*(r?.237:.281),r?-.331:-.381,-.066),this.axis.subVectors(this.root.position,this.anchor),this.sleeve.position.copy(this.anchor),this.sleeve.scale.y=this.axis.length(),this.sleeve.quaternion.setFromUnitVectors(by,this.axis.normalize())}},Ch=class{constructor(t,e){J(this,"arms");this.arms=[new Ah(e,-1),new Ah(e,1)];for(let i of this.arms)t.add(i.root,i.sleeve)}pose(t,e){for(let r of this.arms)r.hide();let i=Math.min(1,e*1.34);if(t.climb){let r=t.climb.progress;if(t.climb.ride){let s=es(r/.14)*(1-es((r-.8)/.2));for(let o of this.arms){let a=(t.climb.ride.up?1:-1)*r*6*Math.PI+o.side*Math.PI/2;o.pose(o.side*.215*i,-.44+(.425+.152*Math.sin(a))*s,-.37-(.14+.07*Math.cos(a))*s,!1,1.18-.25*Math.cos(a),o.side*.23,o.side*.07)}return s}for(let[s,o]of this.arms.entries()){let a=Ye((r-.077*s)/.923,0,1),h=es(a/.33),c=es((a-.35)/.65);o.pose(o.side*(.25-.066*h+.06*c)*i,-.412+.29*h-.286*c,-.298-.285*h+.35*c,!1,.24-.52*c,o.side*.16,o.side*.15)}return es(r/.21)*(1-es((r-.72)/.28))}if(t.swing>0){let r=xa-t.swing,s=es((r-.016)/(ba-.016)),o=es((r-ba-.017)/.284),a=s-o,h=Math.sin(Math.PI*a);return this.arms[0].pose((-.295+.268*a-.037*h)*i,-.366+.314*a+.11*h,-.223-.398*a+.025*h,!0,.14+.18*a,-.33+.09*a,-.52+.45*a),es(r/.105)*(1-es((r-.241)/.253))}return 0}};var Bo=Math.PI,K0=11183243,Rh=7413526,J0=2169114,Ph=1250331;function yy(){let n=vn(64,64),t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#000000e8"),t.addColorStop(.5,"#0000007f"),t.addColorStop(1,"#00000000"),n.fillStyle=t,n.fillRect(0,0,64,64);let e=new hn(new ri(1.58,1.31),new Rr({map:new Qe(n.canvas),transparent:!0,depthWrite:!1}));return e.rotation.x=-Bo/2,e}function _y(n){let t=[[.76,.259,.159],[.86,.23,.151],[1,.197,.147],[1.23,.256,.157],[1.35,.262,.14],[1.43,.11,.104],[1.435,.012,.015]],e=new Ve,i=[],r=[],s=cn(n*742);for(let o=0;o<t.length;o++){let[a,h,c]=t[o];for(let l=0;l<20;l++){let d=l*Bo/10,f=o*20+l,g=o*20+(l+1)%20;i.push(Math.sin(d)*(h+s()*.022),a-s()*(o===0?.186:.033),Math.cos(d)*(c+s()*.021)+(a-1)*.12),o>0&&r.push(f-20,g-20,g,g,f,f-20)}}return e.setAttribute("position",new ee(i,3)),e.setIndex(r),e.computeVertexNormals(),e}function vy(n,t){let e=new Ie,i=new Ie,r=new Ie;e.add(i),i.add(r),r.position.set(0,1.475,.11);let s=[11575171,10592387,10061952][t],o=[6182216,6308416,3888475][t],a=[3750979,4472635,3749175][t],h=new Ht,c=d=>{d.add(h.mesh(n)),h=new Ht},l=cn(t*465+952);h.shape(_y(t),0,0,0,1,1,1,o,Tt),h.c(0,1.45,.119,.137,.21,.16,s,Re,.43),h.r(0,1.259,.203,.207,.334,.068,3550761,Tt,.17);for(let d of[-1,1]){h.r(.111*d,1.294,.198,.09,.287,.083,8746858,Tt,.18,0,-d*.44),h.b(.157*d,1.173,.137,.121,.13,.047,o,Tt,.17,.58*d,.14*d),h.b(.157*d,1.221,.153,.135,.04,.042,7563099,Tt,.17,.58*d,.14*d);for(let f=0;f<5;f++)h.r(d*(.09+l()*.12),.833+l()*.36,.12,.072,l()*.16,.052,5058857,Tt,.16,.6*d,l());h.s(.19*d,1.35,.084,.204,.124,.216,o,Tt)}for(let d=0;d<19;d++)h.r((l()-.5)*.2,1.33-l()*.26,.224,.01+l()*.024,.03+l()*.104,.019,l()>.35?5250074:Rh,Tt,.21,.14,l()-.5);h.b(0,1,.167,.031,.379,.013,3550500,Tt,.11);for(let d=0;d<5;d++)h.s(.023,.89+d*.069,.168+d*.009,.019,.021,.02,K0);if(t===2)for(let d of[-1,1])h.b(.141*d,1.26,.194,.052,.261,.02,13865273,Tt,.18,.38*d,-.06*d);c(i),h.s(0,.15,.029,.241,.288,.258,s,Re,.12),h.r(0,.069,.069,.202,.141,.195,8416857,Re),h.r(0,.011,.112,.143,.093,.135,5974821,Re,.45),h.s(0,.051,.152,.153,.105,.058,J0,Tt),h.r(0,-.004,.138,.149,.065,.091,s,Re,.07);for(let d=-3;d<=3;d++)h.b(d*.017,.083+.001*d*d,.179-.001*d*d,.015,.011+l()*.016,.012,K0,Re,.14,0,l()*.26),d!==1&&h.b(d*.014,.023,.179-.001*d*d,.012,.008+l()*.015,.011,K0,Re,.24,0,-l()*.31);h.r(0,.133,.16,.047,.09,.063,s,Re,-.29),h.r(0,.104,.183,.042,.025,.022,J0,Re);for(let d of[-1,1]){h.r(.114*d,.13,.022,.044,.084,.047,s,Re),h.r(.073*d,.112,.121,.073,.06,.079,s,Re,-.11,0,d*.36),h.s(.052*d,.158,.143,.092,.07,.046,2958369,Tt,0,.23*d,.1*d),h.s(.05*d,.159,.166,.041,.028,.019,16742676,Q,0,.17*d,.18*d),h.s(.05*d,.159,.176,.016,.016,.008,16777133,Q),h.r(.055*d,.19,.137,.118,.049,.067,s,Re,.27,.31*d,.3*d),h.r(.085*d,.058,.111,.042,.106,.051,7419690,Re,.4,0,-.21*d);for(let f=0;f<5;f++)h.r(d*(.035+l()*.043),l()*.065,.163,.012,.047,.022,Rh,Re,.16,0,.13)}if(h.r(-.053,.238,.123,.051,.06,.028,6760224,Re,.6),t!==1){h.s(0,.219,-.024,.253,.182,.235,3223080,Tt,-.14);for(let d=0;d<23;d++)h.r(l()*.158-.079,.284+l()*.023,.032+l()*.03,.035,l()*.078+.018,.067,J0,Tt,-l(),l(),l())}else h.r(.044,.243,.09,.13,.086,.091,Rh,Re);c(r);for(let d of[-1,1]){let f=new Ie,g=new Ie;i.add(f),f.position.set(.245*d,1.305,.041),f.add(g),g.position.set(.029*d,-.321,0),h.s(.006*d,-.093,0,.18,.356,.199,o,Tt),h.c(.021*d,-.209,0,.154,.199,.15,o,Tt,0,0,d*.064);for(let x=0;x<7;x++)h.r(.02*d+.05*Math.sin(x),-.31+l()*.036,.047*Math.cos(x),.07,l()*.117,.071,o,Tt,.13);h.r(.026*d,-.31,0,.125,.102,.112,s,Re),c(f),h.s(0,-.112,0,.115,.28,.116,s,Re),h.c(0,-.24,0,.077,.147,.086,s,Re),h.r(d*.019,-.143,.029,.063,.135,.042,Rh,Re,.19),h.s(0,-.334,0,.104,.143,.069,s,Re);for(let x=0;x<4;x++){let u=(x-1.5)*.025;h.c(u*1.2,-.41,.01,.021,.084,.023,s,Re,-.2,0,u*4),h.c(u*1.37,-.454+l()*.024,.038,.02,.054,.022,8672072,Re,-.89)}h.s(-d*.055,-.347,.028,.037,.099,.044,s,Re,-.52,0,-.54*d),c(g);let p=new Ie,m=new Ie;e.add(p),p.position.set(d*.126,.852,0),p.add(m),m.position.set(0,-.42,0),h.s(0,-.159,0,.22,.556,.249,a,Tt),h.c(0,-.335,0,.176,.195,.19,a,Tt),h.r(0,-.383,.052,.16,.137,.111,t===1?6570292:a,Tt),c(p),h.c(0,-.175,0,.15,.374,.159,a,Tt),h.s(0,-.118,-.021,.17,.308,.188,a,Tt),h.b(0,-.36,.046,.177,.126,.295,2433314,Tt),h.s(0,-.357,.147,.175,.117,.19,2433314,Tt),h.b(0,-.415,.063,.18,.034,.34,Ph,Tt),c(m)}return e}var Ih=class{constructor(t,e){J(this,"world");J(this,"models");J(this,"shade",yy());J(this,"active",new Map);this.world=t,this.models=[0,1,2].map(i=>vy(e,i))}update(t,e){for(let[i,r]of this.active)t.some(s=>s.id===i)||(this.world.remove(r),this.active.delete(i));for(let i of t){let r=this.active.get(i.id);r||(r=new Ie,r.add(this.models[(i.id-1)%3].clone(),this.shade.clone()),this.active.set(i.id,r),this.world.add(r));let[s,o]=r.children,[a,h,c]=s.children,[l,,d,f]=a.children,g=Math.min(1,i.dead*2.1),p=i.walk,m=i.pain/.15,x=Math.sin(i.wind/.34*Bo),u=rn(i.x,i.y)+.004+i.y,b=i.climb?Math.sin(i.climb.progress*Math.PI):0,y=i.stagger/.35;o.visible=!i.climb&&i.grounded,r.position.set(i.x,u,i.z),r.rotation.y=i.yaw,o.position.y=.024,o.scale.y=1+g,s.scale.set(i.scale,Ic(i),i.scale),s.position.y=(.025*Math.sin(2*p)+.012*Math.sin(4*e+i.id))*(1-g)+g*.204-Math.max(0,i.dead-1.8)*.64,s.rotation.x=-g*1.61+b*.29-y*.165,a.rotation.set(.105+x*.27-m*.32+.041*Math.sin(p),.15*Math.cos(p),.064*Math.cos(p)+.026),l.rotation.set(-.123+m*.27+.067*Math.sin(e*3+i.id),.16*Math.sin(p+.5),.19*Math.sin(e*1.37+i.id)-.126+y*.28);for(let[M,v]of[h,c].entries()){let E=p+M*Bo,_=M===0?d:f;v.rotation.x=-Math.sin(E)*.535-.055-b*(M?.33:1.07),v.children[0].rotation.x=Math.max(0,Math.cos(E))*.71+.08,_.rotation.set(-.58-.51*M+.35*Math.sin(E)-x*.6+m*.23-b*(1.5-.28*M),.13*(1-M*2),(.23+.22*Math.sin(E))*(M*2-1)),_.children[0].rotation.x=-.45+.23*Math.sin(E+1)}}}},Lh=class{constructor(t){J(this,"camera",new ln(58,1,.01,4));J(this,"stage",new Pr);J(this,"rig",new Ie);J(this,"hands");J(this,"cell");J(this,"flash");J(this,"mat");this.mat=new ye({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,uniforms:{...t.uniforms,hand:{value:1}}}),this.stage.add(this.rig),this.hands=new Ch(this.stage,this.mat);let e=new Ht,i=1777962,r=4278868,s=9016732,o=13075789,a=16752424,h=6813695,c=(l,d,f,g,p=0,m=0,x=0)=>e.c(m,x,l,d,f,d,g,p,Bo/2);c(-.16,.129,.67,i),c(-.34,.109,.31,h,Q);for(let l=0;l<10;l++)c(-.45+l*.022,.134,.013,l%3===0?o:r);for(let l of[-1,1]){e.b(.062*l,.016,-.405,.018,.04,.341,s),e.b(.078*l,-.005,-.456,.013,.018,.205,h,Q),e.b(.07*l,.029,-.501,.014,.032,.068,o),e.b(.069*l,-.021,-.029,.024,.128,.285,r),e.b(.082*l,-.004,-.035,.006,.027,.257,o),e.b(.054*l,.071,.009,.018,.021,.264,s);for(let d=0;d<8;d++)e.b(.081*l,.035,.088-d*.026,.015,.033,.014,i,0,.28)}c(-.52,.152,.046,i),c(-.541,.144,.011,s),e.b(0,-.04,.012,.141,.118,.32,i),e.b(0,.046,-.008,.139,.062,.334,r),e.b(0,.078,.031,.077,.016,.262,Ph);for(let l=0;l<11;l++)e.b(0,.086,.154-l*.024,.084,.013,.013,r);e.b(0,.095,-.022,.093,.019,.093,s),e.ring(0,.146,-.036,.121,.12,.155,i),e.ring(0,.146,-.012,.113,.11,.113,s),e.ring(0,.146,-.004,.091,.091,.039,r),e.b(.058,.145,-.029,.027,.032,.035,o),e.b(0,.146,-.044,.004,.004,.004,16731164,Q);for(let l=0;l<5;l++)e.b(-.054,.086,.023+l*.021,.011,.005,.012,h,Q);e.b(0,.018,.167,.137,.122,.031,i),e.b(0,.02,.187,.109,.084,.019,r),e.b(0,.021,.198,.087,.051,.009,Ph);for(let l=0;l<4;l++)e.b(-.031+l*.02,.022,.204,.013,.022,.004,l===3?a:h,Q);for(let l of[-.048,.048])for(let d of[-.012,.052])c(.196,.009,.006,s,0,l,d);e.b(0,-.096,.239,.124,.18,.196,i,0,-.22);for(let l of[-1,1]){let d=.061*l,f=l<0?-.197:.112;e.s(d,-.116,f,.154,.166,.207,2631466,Tt,-.32);for(let g=0;g<4;g++)e.s(d*1.26,-.064,f-.075+g*.041,.054,.117,.044,3355191,Tt,.16,0,-.26),e.b(d*1.58,-.056,f-.068+g*.041,.021,.047,.03,2434342,Tt,.09,0,.21);e.s(d*1.31,-.048,f+.041,.069,.111,.063,2369067,Tt,-.84),e.line([d,-.144,f+.032],[d*3.5,-.37,f+.316],.19,3291968,Tt),e.line([d*1.39,-.176,f+.073],[d*1.68,-.205,f+.107],.182,1514015,Tt)}this.rig.add(e.mesh(this.mat)),e=new Ht,c(.009,.075,.251,i,0,-.102,.024);for(let l=0;l<7;l++)c(-.086+l*.029,.078,.016,o,0,-.102,.024);c(.128,.079,.035,r,0,-.102,.024),c(.149,.053,.011,h,Q,-.102,.024),c(.157,.036,.014,Ph,0,-.102,.024),this.cell=e.mesh(this.mat),this.rig.add(this.cell),e=new Ht;for(let l=0;l<7;l++)e.r(0,0,-.62,.053,.073,.28,l%2===0?12845055:3592191,Q,Math.sin(l*2)*.41,Math.cos(l*2)*.41);this.flash=e.mesh(this.mat),this.rig.add(this.flash)}draw(t,e,i){let r=e.p,s=r.aim,o=r.moving*(1-.84*s),a=Math.sin(r.reload/va*Bo);this.camera.aspect=i,this.camera.fov=i<1?72:58,this.camera.updateProjectionMatrix();let h=this.hands.pose(r,i),c=Math.min(.194,i*.217);this.rig.position.set(h*.109+c*(1-s)+Math.sin(r.bob)*o*.014-a*.07,-h*.49-.146-(1-s)*(i<1?.171:.084)+.007*o*Math.cos(2*r.bob)+Math.sin(e.time*2.3)*.002+a*.024+r.kick*.015,-.51+r.kick*.052-.018*a),this.rig.rotation.set(-h*.26+(1-s)*.066+r.kick*.09+a*.53,(1-s)*.154+a*.54,(1-s)*(-.054+o*.045*Math.sin(r.bob))-a*.54,"YXZ"),this.cell.position.set(-.062*a,0,.21*a),this.flash.visible=r.flash>.022,this.flash.rotation.z=e.time*90,t.clearDepth(),t.render(this.stage,this.camera)}};var He=-4.6+.15,Ge=Math.PI,Ke=3293255,pe=1316634,Ue=10135718,Dh=15979927,Uh=2187876,em=8465716,Nh=11938848,Ni=14853191,$0=8804151,zh=16767633;function My(n){let t=vn(1024,1280),e={};[["rialto","R I A L T O","#722430"],["stock","\u2193   CELLAR   \u2022   RECEIVING","#183f40"],["door0","B1    BLOCK  UTILITIES","#1e3b45"],["door1","RIALTO    STORAGE","#782432"],["lock","L O C K E D","#8d241c"],["out","\u2191   SERVICE  ALLEY","#1b554a"],["kernels","POPCORN   \u2022   KERNELS","#6a321c"],["syrup","FOUNTAIN   SYRUP","#103e4a"],["candy","CANDY    /    STOCK","#7e2532"],["reels","35 MM    \u2022    FILM VAULT","#183c43"],["repair","REWIND   &   REPAIR","#4b2921"],["corn","GOLDEN  POP","#ae521f"],["cola","MILL  COLA","#9b2625"],["orange","ORANGE","#d15a14"],["box","MALT  BITES","#7e2435"],["mint","MINTS","#177461"],["fruit","FRUIT  DROPS","#bf4c1b"],["feature","01   \u2022   BLACKOUT","#171d25"],["train","02   \u2022   LAST TRAIN","#183343"],["optics","CAMERAS   /   OPTICS","#173e42"]].forEach(([s,o,a],h)=>{let c=h%2*512,l=Math.floor(h/2)*128;t.fillStyle=a,t.fillRect(c,l,512,128),t.fillStyle=t.strokeStyle="#ffdf9d",t.lineWidth=3,t.strokeRect(c+8,l+8,496,112),t.font="900 79px "+(h===0?"Georgia,serif":"Arial,sans-serif"),t.textAlign="center",t.textBaseline="middle",t.fillText(o,c+256,l+69,456),e[s]=[(c+2)/1024,1-(l+126)/1280,508/1024,124/1280]});let r=new Qe(t.canvas);return r.anisotropy=4,{uv:e,mat:new ye({vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,uniforms:{...n.uniforms,atlas:{value:r}}})}}function nm(n,t,e){let{uv:i,mat:r}=My(t),s=new Ht,o=new Ht,a=cn(449);function h(p,m,x,u,b,y,M=0){s.b(m,x,u,b+.075,y+.066,.055,pe,0,0,M),o.label(m+.032*Math.sin(M),x,u+.032*Math.cos(M),b,y,i[p],M)}function c(){n.add(s.mesh(t),o.mesh(r))}let l=[-1,1].map(p=>{let m=new Ht;m.b(0,0,-p*.595,3.91,.094,1.18,4543314,K);for(let u of[-1,1]){for(let b=0;b<5;b++)m.b(-1.77+b*.885,.059*u,-p*.587,.062,.046,1.08,Ke);for(let b of[.065,1.121])m.b(0,.058*u,-p*b,3.96,.046,.069,pe);m.b(0,.085*u,-p*1.04,3.93,.022,.08,Ni);for(let b=0;b<16;b++)m.b(-1.8+b*.24,.101*u,-p*1.04,.092,.013,.086,pe,0,0,.47)}for(let u of[-1.69,-.67,.67,1.69])m.b(u,.068,-p*.157,.151,.065,.338,pe),m.c(u,.036,0,.136,.279,.136,Ue,0,0,0,Ge/2);for(let u=0;u<19;u++)for(let b=0;b<4;b++)m.b(-1.77+u*.197,.052,-p*(.24+b*.194),.112,.014,.026,6911091,0,0,(b%2?1:-1)*.69);for(let u of[-1.51,-1.13])m.b(u,.115,-p*.835,.054,.143,.062,Ue);m.b(-1.32,.19,-p*.835,.452,.058,.065,Ue);let x=m.mesh(t);return x.position.set(-20.5,.253,xt.z+p*1.2),n.add(x),{obj:x,s:p}});s.b(-18.49,1.72,-16,.15,3.44,4.85,5585201,De),h("rialto",-18.62,2.22,-16,2.53,.548,-Ge/2),h("stock",-18.62,1.71,-16,2.23,.352,-Ge/2),s.b(-18.76,2.756,-16,.61,.15,2.88,Ke),s.b(-18.91,2.66,-16,.19,.063,2.52,zh,Q),e(-19.05,2.61,-16,3.43,16753221,.48);for(let p of[-1,1])s.b(-20.51,.173,-16+p*1.263,4.18,.128,.145,Ke),s.c(-18.63,1.47,-16+p*1.477,.066,2.86,.066,Ue),s.b(-18.73,1.115,-16+p*1.477,.203,.38,.224,pe),s.b(-18.84,1.138,-16+p*1.477,.037,.111,.143,Ni,Q);s.b(-22.53,.149,-16,.138,.041,2.61,Ni);for(let p=0;p<12;p++)s.b(-22.53,.174,-17.16+p*.21,.133,.012,.101,pe,0,0,-.38);s.b(-22.596,He/2,-16,.191,.15-He,2.4,Ke);for(let p of fu)s.b(p.x,.15+(p.bottom+p.h)/2,p.z,p.w,p.h-p.bottom,p.d,p.h===-4.6?8418664:4670528,K);for(let p of sa){let m=p.h- -4.6;s.b(p.x,He+m/2,p.z,p.w,m,p.d,p.h===0?5856599:8605767,p.h===0?K:De)}for(let[p,m]of yc.entries())s.b(m.x,.15+(m.h+m.bottom)/2,m.z,m.w+.001,m.h-m.bottom,m.d,6841437,K),s.b(m.x-m.w*.393,.154+m.h,m.z,.048,.02,2.37,p%4===0?Ni:Ue);for(let p of[-1,1]){let m=-16+p*1.096;s.line([-21.04,-.06,m],[-16.31,He+.98,m],.067,Ue);for(let x=6;x<25;x+=4){let u=yc[x];s.b(u.x,u.h+.49,m,.142,.117,.179,pe),s.b(u.x,u.h+.49,m-p*.096,.103,.079,.039,zh,Q)}}for(let[p,m]of Zr.entries()){let x=m.dir>0?0:Ge;s.frame(m.x,He,m.z,x,()=>{s.b(0,1.35,.065,2.08,2.7,.13,pe),s.b(0,1.265,.135,1.76,2.525,.086,2906195,K);for(let u of[-1,1]){s.b(u*.963,1.32,.155,.123,2.64,.167,Ke),s.b(u*.854,1.266,.192,.048,2.52,.043,Ue);for(let b of[.41,1.39,2.18])s.c(u*.84,b,.217,.066,.171,.066,pe);s.b(u*.932,.728,.25,.068,1.428,.043,Ni);for(let b=0;b<5;b++)s.b(u*.932,.17+b*.263,.28,.083,.138,.028,pe,0,0,0,-.34)}s.b(0,.204,.198,1.62,.308,.049,Ue,K),s.b(0,1.953,.197,.97,.527,.06,pe),s.b(0,1.96,.234,.861,.436,.032,3360334,Ze);for(let u=-3;u<=3;u++)s.b(u*.117,1.953,.27,.024,.446,.023,Ue);s.b(0,1.087,.23,1.65,.121,.131,pe),s.b(0,1.126,.302,1.26,.068,.061,Ue),s.ring(.52,1.068,.36,.178,.25,.156,Ue),s.b(.52,.962,.362,.201,.159,.109,Ni),s.b(.52,.956,.422,.038,.065,.021,pe),s.b(0,2.709,.139,.58,.15,.18,pe),s.b(0,2.71,.247,.44,.081,.046,16725016,Q),s.b(0,.009,.394,2.1,.018,.52,Ke),s.b(0,.022,.601,2.04,.014,.065,Ni)}),h("door"+p,m.x,He+3.095,m.z+.145*m.dir,2.34,.416,x),h("lock",m.x,He+1.467,m.z+.216*m.dir,.91,.231,x),e(m.x,He+2.7,m.z+.298*m.dir,1.76,16725797,.42)}h("out",-16.39,He+3.018,-16,2.06,.406,Ge/2);for(let p of[-1,1])s.c(-16.39,He+3.64,-16+p*.86,.026,.89,.026,Ke);for(let p of[-18.12,-14.52,-11.43]){s.b(p,He+4.011,-12,.197,.313,14.94,Ke);for(let m of[-16.21,-8.03])if(!(p<-18&&m<-14)){s.b(p,He+3.528,m,.53,.123,2.12,Ke);for(let x of[-1,1])s.c(p,He+3.823,m+x*.82,.032,.55,.032,pe),s.b(p+x*.13,He+3.449,m,.105,.065,1.99,p===-11.43?11991802:zh,Q);e(p,He+3.36,m,2.3,p===-11.43?7060419:16760674,.26)}}for(let p=0;p<3;p++){s.c(-14.82,He+3.671,-12.6+p*.28,.131,10.33,.131,p===0?Nh:Ke,0,0,0,Ge/2);for(let m of[-18.3,-15,-11.7])s.c(m,He+3.671,-12.6+p*.28,.173,.082,.173,Ue,0,0,0,Ge/2)}for(let p of[-1,1])s.b(-14.24,He+.009,-16+p*.972,4.12,.016,.049,Ni),s.b(-14.85,He+.009,-10.87+p*.804,3.45,.016,.046,14137720);function d(p,m,x,u,b){s.c(p,m,x,u*.935,.086,u*.935,pe,0,Ge/2);for(let y of[-1,1]){s.c(p,m,x+y*.048,u,.019,u,b,0,Ge/2),s.c(p,m,x+y*.065,u*.21,.04,u*.21,Ke,0,Ge/2);for(let M=0;M<6;M++){let v=M*Ge/3;s.c(p+Math.sin(v)*u*.303,m+Math.cos(v)*u*.303,x+y*.061,u*.211,.01,u*.211,pe,0,Ge/2)}}s.c(p,m,x,u*.09,.197,u*.09,Ni,0,Ge/2)}function f(p,m,x,u,b){s.frame(p,m,x,b,()=>{let y=u?.496:.332;s.b(0,.073,0,.695,.145,.444,Ke),s.b(0,.345,0,.68,.465,.39,u?3559769:pe),s.b(0,.356,.204,.557,.37,.037,u?Ke:4667441);for(let M of[-1,1])s.line([M*.187,.48,0],[M*y*.568,.79,0],.068,Ke),d(M*y*.568,.781,.047,y,u?Ue:8881528),s.c(M*.159,.354,.241,.085,.059,.085,Ue,0,Ge/2);for(let[M,v,E,_]of[[.404,.216,.165,pe],[.51,.192,.089,Ni],[.607,.229,.137,Ke],[.679,.183,.03,2646125]])s.c(M,.374,0,v,E,v,_,0,0,0,Ge/2);for(let M=0;M<5;M++)s.b(-.244+M*.054,.46,.229,.023,.094,.021,pe);s.c(-.218,.234,.246,.033,.03,.033,16758602,Q,Ge/2)})}for(let p of Ko){let E=function(_,T,S,w,C,I){o.frame(x,He,u,M,()=>o.label(T,S,w,C,I,i[_]))};var g=E;let{kind:m,x,z:u,w:b,d:y}=p,M=m==="candy"?0:m==="kernels"||m==="syrup"?Ge/2:m==="reels"||m==="cameras"?-Ge/2:Ge,v=Math.abs(M)===Ge/2?y:b;s.frame(x,He,u,M,()=>{if(["kernels","syrup","reels","candy"].includes(m)){for(let _ of[-1,1])for(let T of[-1,1])s.b(_*(v/2-.053),1.454,T*.493,.095,2.908,.102,Uh),s.b(_*(v/2-.053),.068,T*.493,.155,.137,.137,pe);for(let _=0;_<4;_++){let T=.186+_*.818;if(s.b(0,T,0,v,.095,1,$0,K),s.b(0,T,.501,v,.111,.062,Ke),s.b(0,T,.54,v,.03,.012,Ni),_===3)continue;let S=m==="candy"?6:m==="reels"?5:4,w=(v-.24)/S;for(let C=0;C<S;C++){let I=(C-(S-1)/2)*w;if(m==="kernels"){let D=(a()-.5)*.13;s.s(I,T+.363,0,w*.97,.711,.771,13609585,K,0,0,D),s.b(I,T+.649,0,w*.79,.11,.24,12686945,K,0,0,D),s.b(I,T+.712,0,w*.87,.037,.135,Dh,0,0,0,D),E("corn",I,T+.36,.389,w*.68,.162)}else if(m==="syrup"){let D=(C+_)%2?em:10900764;s.c(I,T+.364,0,.536,.594,.536,D);for(let U of[.095,.584])s.c(I,T+U,0,.552,.036,.552,Ue);s.c(I,T+.673,0,.449,.04,.449,pe),s.c(I+.107,T+.719,.042,.11,.072,.11,Dh),E((C+_)%2?"cola":"orange",I,T+.378,.271,.381,.159)}else if(m==="candy"){s.b(I,T+.314,-.197,w-.045,.485,.442,10974532,K);for(let D=0;D<2;D++){let U=[em,Uh,11752998][(C+_)%3];s.b(I,T+.192+D*.3,.208,w-.055,.281,.542,U);for(let H of[-1,1])s.b(I+H*w*.394,T+.192+D*.3,.484,.041,.269,.013,Dh);E(["box","mint","fruit"][(C+_)%3],I,T+.19+D*.3,.49,w*.64,.188)}}else if((C+_)%3===0)d(I,T+.421,.244,.68,_%2?11834198:Ue);else for(let D=0;D<4+(C+_)%3;D++)s.c(I,T+.101+D*.112,0,.681,.097,.681,D%3===0?4675417:8685959),s.c(I,T+.139+D*.112,0,.7,.023,.7,Ue),s.b(I,T+.099+D*.112,.342,.222,.052,.018,Dh)}}s.b(0,2.785,.479,v*.82,.357,.119,pe),E(m,0,2.785,.544,v*.8,.331)}else if(m==="toolbox"){for(let _ of[-1,1])for(let T of[-1,1])s.c(.398*_,.082,T*.317,.145,.079,.145,pe,0,Ge/2);s.b(0,.669,0,1.047,1.053,.778,Nh);for(let _=0;_<6;_++)s.b(0,.261+.154*_,.407,.944,.134,.072,9314841),s.b(0,.309+.154*_,.455,.847,.03,.041,Ue);s.b(0,1.213,0,1.087,.076,.847,pe)}else if(m==="workbench"){for(let _ of[-1,1])for(let T of[-1,1])s.b(_*1.811,.479,T*.458,.111,.962,.112,Ke);s.b(0,.261,0,3.77,.064,1.035,$0),s.b(0,.965,0,3.91,.14,1.19,11566412,K),s.b(0,1.642,-.532,3.82,1.29,.089,6702128,K);for(let _=0;_<7;_++)for(let T=0;T<21;T++)s.b(-1.73+T*.17,1.164+_*.156,-.479,.024,.025,.013,pe);for(let _=0;_<5;_++){let T=-1.676+_*.221;s.b(T,1.68,-.43,.054,.488-_*.039,.058,Ue),s.ring(T,1.947-_*.021,-.424,.152,.152,.149,Ue),s.b(T,1.461,-.407,.071,.207,.071,_%2?pe:Nh)}s.b(0,2.316,-.296,3.827,.108,.59,Ke),s.b(0,2.237,-.102,3.52,.06,.077,zh,Q),s.b(.615,1.131,.136,1.45,.162,.618,Uh);for(let _ of[-1,1])s.b(.611+_*.42,1.45,.011,.099,.651,.113,Ke),d(.611+_*.42,1.63,.138,.632,Ue);s.b(-1.257,1.199,.087,.79,.319,.406,Nh),s.b(-1.257,1.36,.087,.802,.051,.449,pe),s.b(-1.257,1.254,.306,.126,.121,.037,Ue);for(let _ of[-1,1])s.b(-1.257+_*.16,1.443,.09,.045,.117,.04,pe);s.b(-1.257,1.502,.09,.361,.042,.045,pe);for(let _=0;_<3;_++)s.c(-.409,1.084+_*.092,.126,.581,.085,.581,Ue)}else if(m==="cartons")for(let _ of[-1,1])for(let T=0;T<2;T++)s.b(_*.402,.296+T*.584,0,.791,.58,1.152,10052146,K),s.b(_*.402,.309+T*.584,0,.126,.594,1.165,14200173);else{for(let _ of[-1,1])for(let T of[-1,1])s.b(_*1.288,.496,T*.42,.126,.994,.131,Ke);s.b(0,.917,0,v-.02,.143,1.057,$0,K),s.b(0,.34,0,v-.05,.091,1.04,Ke);for(let _ of[-1,1]){f(_*.731,.991,0,m==="projector",_>0?-.33:.24);for(let T=0;T<3;T++)s.c(_*.756,.439+T*.119,0,.735,.106,.735,T===1?Uh:Ue);E(m==="cameras"?"optics":_>0?"feature":"train",_*.738,.912,.537,1.04,.13)}}}),m==="workbench"&&(h("repair",x,He+2.774,-4.594,2.89,.438,Ge),e(x,He+2.18,u,1.87,16758361,.38))}return c(),p=>{let m=p.hatchProgress;for(let{s:x,obj:u}of l)u.rotation.x=x*(Ge/2)*m*m*(3-2*m)}}var Je=Math.PI,Qt=13210699,Fh=16767650,_i=2235168,ns=5383462,er=9969717,Oh=5642026,tc=1260608,im=15191456,wy=9728354,ec=16732715,nr=16769956;function Ty(n){let t=vn(2048,1536),e={},i="#ffe2a3",r="#241b21",s="#13343a",o="#74142a";function a(d,f,g,p,m,x,u){t.save(),t.translate(f,g),t.fillStyle=x,t.fillRect(0,0,p,m),t.beginPath(),t.rect(0,0,p,m),t.clip(),u(),t.restore(),e[d]=[(f+2)/2048,1-(g+m-2)/1536,(p-4)/2048,(m-4)/1536]}function h(d,f,g,p,m,x=i,u="sans-serif"){t.fillStyle=x,t.textAlign="center",t.textBaseline="middle",t.font="900 "+p+"px "+u,t.fillText(d,f,g,m)}function c(d,f,g,p,m=20){t.strokeStyle=p,t.lineWidth=4;for(let x=0;x<=m;x++){let u=x*Je/m;t.beginPath(),t.moveTo(d,f),t.lineTo(d+g*Math.cos(u),f-g*Math.sin(u)),t.stroke()}}a("name",0,0,1536,256,o,()=>{c(768,260,805,"#9f2935",44);for(let d of[-1,1])for(let f=0;f<4;f++)t.fillStyle="#fc9c48",t.fillRect(768+d*(536+23*f),54+f*19,d*(201-f*23),7);for(let[d,f]of Array.from("RIALTO").entries())h(f,343+d*170,148,237,168,r),h(f,343+d*170,138,237,168,"#fff0ba")}),a("bill",0,256,1536,256,"#ffdd96",()=>{t.fillStyle="#cea86a";for(let d=0;d<6;d++)t.fillRect(0,8+d*48,1536,2);h("\u2605    M I D N I G H T   S H O W    \u2605",768,62,67,1390,o),h("T H E   B L A C K O U T",768,172,115,1440,r)}),["C O N C E S S I O N S","A U D I T O R I U M","\u2191    AUDITORIUM    \u2022    3","\u2190   CONCESSIONS   \u2192","R I A L T O","L O C K E D","P O P C O R N","M I L L H A V E N   \u2022   1 9 2 8"].forEach((d,f)=>{a("tag"+f,f%2*768,512+128*Math.floor(f/2),768,128,f===5||f===6?o:s,()=>{t.strokeStyle="#c58c4b",t.lineWidth=4,t.strokeRect(9,8,750,111),h(d,384,68,84,696)})});for(let d=0;d<2;d++)a("poster"+d,1536,d*768,512,768,d?"#182b3e":"#4c0d24",()=>{let f=d?"#69c9bf":"#ff8541";c(256,500,560,d?"#245164":"#781930",25),t.fillStyle=f,t.beginPath(),t.arc(256,276,162,0,2*Je),t.fill(),t.fillStyle="#10151e";for(let g=0;g<16;g++){let p=500-(g*103+47)%182;t.fillRect(g*33,p,35,540-p);for(let m=0;m<4;m++)t.fillStyle=f,t.fillRect(8+g*33,p+9+m*23,6,10),t.fillStyle="#10151e"}if(t.fillRect(0,524,512,256),d)t.beginPath(),t.arc(219,253,127,0,Je*2),t.fill(),t.fillRect(256,171,7,243);else{t.fillStyle=i,t.beginPath();for(let[g,p]of[[290,109],[143,326],[231,312],[181,461],[355,244],[265,260]])t.lineTo(g,p);t.fill()}h("R I A L T O    P I C T U R E S",256,50,26,434),h(d?"LAST TRAIN":"BLACKOUT",256,600,87,462,i,"serif"),h(d?"T O    M I L L H A V E N":"A   C I T Y   I N   D A R K N E S S",256,670,27,420,f),t.strokeStyle=i,t.lineWidth=5,t.strokeRect(15,15,482,738)});a("menu",0,1024,1024,512,r,()=>{for(let[d,f]of["BUTTERED POPCORN","SODA  /  LARGE","CHOCOLATE MALTS","CANDY BOX"].entries())h(f,364,89+d*111,63,674),h(["25\xA2","15\xA2","35\xA2","10\xA2"][d],864,89+d*111,79,200,"#ffac55")}),a("crest",1024,1024,512,512,o,()=>{c(256,421,370,"#ca7943",26),t.fillStyle=r,t.beginPath(),t.arc(256,261,172,0,Je*2),t.fill(),h("R",249,276,301,316,i,"serif"),t.strokeStyle=i,t.lineWidth=6,t.strokeRect(9,9,494,494)});let l=new Qe(t.canvas);return l.anisotropy=4,{uv:e,mat:new ye({vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,uniforms:{...n.uniforms,atlas:{value:l}}})}}function sm(n,t,e){let{mat:i,uv:r}=Ty(t),s=new Ht,o=new Ht;function a(f,g,p,m,x,u,b=0){s.frame(f,g,p,b,()=>{s.b(0,0,-.041,m+.086,x+.086,.076,Qt),s.b(0,0,.002,m+.028,x+.028,.031,_i)}),o.label(f+Math.sin(b)*.022,g,p+Math.cos(b)*.022,m,x,r[u],b)}s.frame(-10.35,0,-12,Je/2,()=>{s.b(0,10.54,0,14,13.96,.4,6505531,K),s.b(0,9.49,.23,11.94,10.58,.18,tc);for(let f of[-1,1]){s.b(f*4.45,1.7,.21,5.09,3.39,.36,tc);for(let g of[2.25,4.53,6.62]){s.b(f*g,1.58,.53,.38,3.14,.54,_i);for(let p of[-1,1])s.b(f*g+.123*p,1.67,.815,.037,2.61,.044,Qt);for(let p of[.32,2.83])s.b(f*g,p,.57,.49,.16,.61,Qt)}for(let g of[3.38,5.57])s.b(f*g,1.69,.48,1.78,2.62,.16,_i);for(let g=0;g<4;g++){let p=f*(6.51-g*.55),m=10.09-g*.74;s.b(p,4.2+m/2,.36,.49,m,.46,g%2?8409403:12157521,K),s.b(p,4.4+m/2,.605,.056,m-.54,.036,g%2?ec:Qt,g%2?Q:0)}for(let g=0;g<6;g++){let p=8.39+g*.4;s.line([0,5.1,.37],[f*4.55,p,.37],.055,Qt,0,!0)}}for(let f=0;f<5;f++){let g=13.97-f*1.95;s.b(0,14.18+f*.72,.25,g,.73,.61,9789502,K),s.b(0,14.5+f*.72,.57,g,.085,.105,Qt)}s.b(0,11.16,1.02,.68,7.5,1.68,Oh);for(let f of[-1,1])for(let g of[.32,1.78])s.b(f*.364,11.16,g,.072,7.46,.053,ec,Q);for(let f of[7.46,14.88])s.b(0,f,1.05,.92,.15,1.83,Qt);s.b(0,11.18,1.88,.1,7.41,.1,ec,Q),s.b(0,3.58,1.53,13.61,1.05,2.61,Oh),s.b(0,4.155,1.42,14,.11,2.84,6444372,K);for(let f of[3.01,3.13,4.045,4.145])s.b(0,f,1.52,13.82,.056,2.77,Qt),s.b(0,f,2.92,13.84,.043,.046,ec,Q);for(let f of[-1,1]){for(let g=0;g<4;g++)s.b(f*(4.96+.22*g),3.57,2.9,.11,.48-g*.06,.08,nr,Q);for(let g=0;g<10;g++)s.b(f*(6.65-g*.145),3.56,2.92,.062,.81,.09,Qt)}for(let f=0;f<52;f++){let g=(f-25.5)*.26;for(let p of[3.195,3.978])s.s(g,p,2.947,.075,.075,.064,nr,Q);if(f%2===0)for(let p of[.94,1.65,2.36])s.b(g,3.033,p,.126,.043,.13,nr,Q)}}),a(-9.62,6.05,-12,8.62,1.53,"name",Je/2),a(-7.432,3.585,-12,9.19,.677,"bill",Je/2);for(let f of[-1,1]){for(let g=0;g<6;g++){let p=r.name;o.label(-9.3,14.14-1.18*g,-12+f*.348,1.07,1.065,[p[0]+(g*170+258)/2048,p[1],170/2048,p[3]],f<0?Je:0)}for(let[g,p]of[3.38,5.57].entries())a(-9.74,1.62,-12+f*p,1.35,2.11,"poster"+(f<0?1-g:g),Je/2);e(-7.37,3.5,-12+f*4.4,3.55,16737321,.39),e(-9.38,5.94,-12+f*3.33,3.11,16729380,.42)}s.b(-14.24,5.69,-18.99,8.48,11.12,.17,ns),s.b(-14.24,7.5,-5.08,8.48,7.97,.2,ns),s.b(-14.24,11.19,-12,8.48,.16,14,wy,K);for(let f of[-18.35,-10.44])s.b(f,5.64,-16.45,.22,11.16,5.1,ns),s.b(f,7.51,-9.54,.22,7.52,8.78,ns);for(let f of ru)s.b(f.x,.15+(f.bottom+f.h)/2,f.z,f.w,f.h-f.bottom,f.d,_i,K),s.b(f.x,.156+f.h,f.z,f.w,.012,f.d,Oh,Tt);s.b(-14.25,3.9,-13.88,7.76,.55,.13,ns);for(let f of[-1,1])s.b(-14.25+f*2.855,2.12,-13.95,2.47,4.16,.13,ns),a(-14.25+f*2.88,1.79,-13.85,1.04,1.61,"poster"+(f>0?1:0));for(let f of Yo){let g=.15+f.h;s.b(f.x,g-(f.h-f.bottom)/2,f.z,f.w,f.h-f.bottom,f.d+.002,ns),s.b(f.x,g-.075,f.z,f.w-.26,.174,f.d+.01,er,Tt),s.b(f.x,g+.018,f.z+(f.x===-14.25?1:-1)*f.d*.43,f.w-.19,.022,.038,Qt);for(let p of[-1,1])s.b(f.x+p*(f.w*.5-.25),g+.017,f.z,.045,.012,f.d,Fh)}function h(f,g,p,m,x,u,b){for(let y=0;y<=b;y++){let M=y/b,v=f+(m-f)*M,E=g+(x-g)*M,_=.15+p+(u-p)*M,T=y===0||y===b;s.c(v,_+.48,E,T?.116:.043,1,.043+(T?.073:0),Qt),T?(s.c(v,_+.15,E,.218,.3,.218,_i),s.s(v,_+1.09,E,.185,.185,.185,Fh)):s.c(v,_+.48,E,.089,.138,.089,Qt)}for(let y of[.18,.96])s.line([f,.15+p+y,g],[m,.15+u+y,x],y>.5?.088:.048,Qt)}for(let[f,g]of gc.entries()){let p=f===1?g.x2-.075:g.x1+.075;h(p,g.start,g.low,p,g.end,g.high,g.n),(f===0||f===3)&&h(g.x2-.075,g.start,g.low,g.x2-.075,g.end,g.high,g.n)}h(-15.85,-13.83,4.06,-12.65,-13.83,4.06,13),h(-16,-11.75,7.5,-16,-6.95,7.5,18);for(let f of[-15.85,-12.65]){for(let g of Yo.filter(p=>p.bottom===2.03&&Math.abs(p.x-f)<1.3))s.b(f,.15+g.h/2,g.z,.124,g.h,g.d,ns);s.line([f,4.21,-13.9],[f,2.18,-17.05],.14,Qt)}for(let f=-10;f<=10;f++){let g=.149*f;s.line([-14.25,4.09,-18.82],[-14.25+Math.sin(g)*3.58,4.09+Math.cos(g)*3.58,-18.82],f%2?.046:.088,Qt,0,!0)}a(-14.25,4.91,-18.66,1.48,1.48,"crest"),a(-14.25,3.56,-18.66,3.39,.52,"tag3");for(let f of[-1,1]){let g=-14.25+3.02*f;for(let p of[-1,0,1])s.b(g+p*.164,4.67,-18.64,.126,p?2.16:2.85,.16,p?Qt:nr,p?0:Q),s.b(g+p*.164,4.67,-18.55,.051,p?1.47:2.09,.028,nr,Q);e(g,4.69,-18.38,2.85,16756295,.53)}function c(f,g,p,m,x){s.c(f,(m+g)/2,p,.055,m-g,.055,Qt);for(let u=0;u<3;u++){let b=x*(1-u*.22),y=g-u*.12;s.c(f,y,p,b,.115,b,nr,Q),s.c(f,y+.062,p,b+.065,.043,b+.065,Qt)}e(f,g-.18,p,x*2.47,16757073,.36)}c(-14.25,7.93,-15.55,11.1,1.44),c(-14,7.08,-8.02,7.41,.84),c(-13.35,10.52,-8.89,11.1,1.16);for(let[f,g]of[[-18.23,1],[-10.56,-1]]){for(let p=-18.52;p<-5.4;p+=1.61){s.b(f,7.48,p,.089,7.09,.094,Qt);for(let m of[6.18,9.33])s.b(f+g*.049,m,p,.11,.84,.18,_i),s.b(f+g*.119,m,p,.083,.58,.123,nr,Q)}for(let p of[4.38,5.12,7.35,7.82,8.66,10.96])s.b(f,p,-12,.1,.074,13.67,Qt)}let l=4.06+.15;s.frame(-11.38,l,-8.015,-Je/2,()=>{s.b(0,.56,.59,5.58,1.12,.82,tc);for(let f=-14;f<=14;f++)s.b(f*.186,.51,1.01,.037,.84,.036,Qt);for(let f of[.11,.98,1.095])s.b(0,f,.62,5.58,.05,.89,Qt);s.b(0,1.17,.56,5.6,.13,1.14,im,K),s.b(0,1.975,-.65,5.68,2.46,.22,tc);for(let f of[1.27,1.76,2.25])s.b(0,f,-.42,5.6,.055,.39,Qt);for(let f of[-1,1])for(let g=0;g<8;g++){let p=f*(1.14+g*.188);for(let m of[1.3,1.79])s.c(p,m+.129,-.42,.112,.254,.112,g%2?9844511:1860949),s.c(p,m+.171,-.42,.115,.071,.115,Fh),s.c(p,m+.292,-.42,.058,.092,.058,Qt)}s.b(0,2.93,.34,5.6,.45,1.54,er);for(let f=0;f<28;f++)s.b(-2.7+f*.2,2.7,1.07,.078,.045,.076,nr,Q);s.b(-1.93,1.36,.58,1.02,.25,.74,er),s.b(-1.93,2.36,.58,1.02,.24,.74,er);for(let f of[-1,1])for(let g of[-1,1])s.b(-1.93+f*.47,1.85,.58+g*.32,.052,.87,.053,Qt);s.c(-1.93,2.12,.58,.48,.233,.46,_i),s.b(-1.93,1.549,.58,.91,.132,.613,15840854);for(let f=0;f<36;f++)s.s(-2.31+f%8*.107,1.623+.054*Math.sin(f*1.6),.34+f%5*.12,.136,.153,.13,f%3?16762702:16772019);for(let f=0;f<3;f++){s.b(.1,1.26+f*.146,.82-f*.131,1.76,.072,.295,_i);for(let g=0;g<7;g++){let p=-.62+g*.238;s.b(p,1.321+f*.146,.82-f*.131,.202,.069,.206,[12396063,2069895,16160556][(f+g)%3]),s.b(p,1.36+f*.146,.82-f*.131,.065,.012,.18,Fh)}}s.b(1.88,1.71,.32,1.18,.96,.42,_i),s.b(1.88,2.03,.54,1.136,.257,.062,er);for(let f=0;f<4;f++)s.b(1.5+f*.25,1.85,.625,.181,.157,.18,f%2?tc:11354149),s.c(1.5+f*.25,1.74,.636,.057,.114,.061,_i),s.c(1.5+f*.25,1.42,.765,.158,.346,.158,im),s.c(1.5+f*.25,1.42,.765,.16,.165,.16,er)}),a(-12.52,l+2.944,-8.015,4.04,.42,"tag0",-Je/2),a(-10.906,l+1.83,-8.015,2.11,1.05,"menu",-Je/2),a(-12.35,l+2.36,-9.945,.938,.176,"tag6",-Je/2),a(-14.17,l+1.85,-5.24,2.67,.88,"tag4",Je),a(-17.07,8.85,-5.24,1.99,.43,"tag2",Je);for(let f of[-1,1])s.b(-14.25+f*1.395,4.594,-13.97,.106,.89,.091,Qt);a(-14.25,4.584,-13.98,2.72,.41,"tag3",Je),a(-14.25,4.584,-13.7,2.72,.41,"tag4"),a(-17.07,7.97,-11.797,1.94,.41,"tag2"),s.b(-17.07,7.98,-11.88,2.14,.61,.12,ns);for(let f of[-17.78,-16.42])s.c(f,9.68,-11.88,.045,2.86,.045,Qt);a(-13.31,9.22,-12.017,2.22,.46,"tag4",Je);for(let f of[-2,-1,0,1,2])s.b(-13.31+f*1.06,9.37,-11.99,.051,3.42,.035,Qt);s.b(-13.31,7.73,-11.99,5.48,.113,.046,Qt);let d=7.5+.15;s.b(-13.31,d+1.76,-11.86,5.53,3.53,.215,Oh),s.b(-13.31,d+.016,-9.11,4.99,.026,4.33,er,Tt);for(let f of[-1,1]){s.b(-13.31+f*2.38,d+.034,-9.11,.034,.021,4.2,Qt),s.b(-13.31,d+.034,-9.11+f*2.06,4.76,.021,.04,Qt);let g=-13.31+f*1.19;s.b(g,d+1.27,-11.719,2.18,2.54,.11,Qt);for(let p of[-1,1]){let m=g+p*.521;s.b(m,d+1.258,-11.65,1.022,2.453,.11,ns),s.b(m,d+1.285,-11.59,.847,2.194,.019,er,Tt),s.b(m,d+.222,-11.57,.951,.278,.049,Qt),s.c(m,d+1.863,-11.559,.535,.055,.535,Qt,0,Je/2),s.c(m,d+1.863,-11.518,.444,.034,.444,_i,Ze,Je/2),s.b(m-p*.32,d+1.039,-11.478,.047,.644,.086,Qt);for(let x of[.76,1.32])s.b(m-p*.32,d+x,-11.532,.062,.071,.139,Qt)}a(g,d+1.42,-11.442,.726,.183,"tag5"),s.b(g,d+1.04,-11.41,.665,.095,.083,_i),s.b(g,d+.987,-11.352,.17,.208,.088,Qt),s.b(g,d+2.612,-11.624,.307,.04,.064,ec,Q)}a(-13.31,d+2.96,-11.555,3.49,.499,"tag1"),a(-13.68,9.36,-5.25,3.11,.52,"tag7",Je);for(let f of[-1,1])a(-10.67,9.36,-8.46+1.48*f,1.24,1.87,"poster"+(f>0?1:0),-Je/2);n.add(s.mesh(t),o.mesh(i))}var Vo=Math.PI,vi=4739418,dn=1317667,Ey=14000963,ir=16757818,om=16379592,rm=1722706,Ay=8912877,am=12074532,tf=.15;function cm(n,t){for(let s of ua){let o=new Ht,a=s.side;for(let h of xr.filter(c=>c.tower===s)){let{high:c,low:l,hole:d,plane:f,dir:g}=h,p=c.h+tf,m=l.h+tf;for(let _ of Qr.get(c)){let{x:T,z:S,w,d:C}=_;o.b(T,p-.092,S,w,.127,C,2304304);let I=Math.ceil(C/.145);for(let D=0;D<I;D++)o.b(T,p-.016,S+(D+.5-I/2)*C/I,w,.032,.039,vi)}let{x,z:u,w:b,d:y}=c,M=a*(yn+.035);o.b(M,p-.077,u,.1,.17,y,dn),o.b(M,p+.988,u,.076,.071,y,vi),o.b(M,p+.394,u,.047,.044,y,3554370);for(let _=-12;_<=12;_++){let T=_%6===0;o.b(M,p+.48,u+_*.239,T?.065:.033,.984,T?.062:.033,T?vi:3554370),T&&o.b(M,p+.084,u+_*.239,.094,.16,.084,dn)}for(let _ of[-1,1]){let T=u+_*(y/2-.042);o.b(x,p-.089,T,b,.19,.093,dn),o.b(x,p+.987,T,b,.066,.071,vi),o.b(x,p+.396,T,b,.04,.04,3554370);for(let S=1;S<11;S++)o.b(a*(yn+S*.236),p+.477,T,.042,1,.047,3554370);o.line([M,p-.138,T],[a*10.31,p-.958,T],.079,3554370,0,!0),o.b(a*10.26,p-.9,T,.129,.33,.18,dn)}let v=p-m;for(let _ of[-1,1]){let T=h.x+_*.465;o.b(T,m+v*.5+.404,f,.061,v+.808,.09,vi),o.b(T,m+v*.5,f-g*.051,.049,v,.012,6844537);for(let w of[m+.13,p-.123,p+.765])o.b(T,w,f,.096,.11,.127,dn);o.b(T,p+.62,f,.071,.22,.097,9929315);let S=d.x+_*d.w*.5;o.b(S,p-.066,d.z,.054,.152,d.d,3554370),o.b(S,p+.861,d.z,.056,.059,d.d,6844537),o.b(S,p+.431,d.z,.042,.037,d.d,3554370);for(let w of[-1,1])o.b(S,p+.435,d.z+w*(d.d-.05)/2,.062,.872,.057,vi);o.line([T,p+.78,f],[S,p+.858,f],.053,vi,0,!0),o.b(S,p+.705,d.z-g*(d.d-.05)/2,.065,.122,.063,9929315)}let E=Math.round(v/.3);for(let _=1;_<=E;_++){let T=m+_*v/E;o.b(h.x,T,f,.914,.054,.073,6844537),o.b(h.x,T+.029,f,.754,.009,.07,10656905)}o.b(h.x,p-.062,d.z-g*d.d/2,d.w,.135,.055,9929315)}n.add(o.mesh(t))}}function lm(n,t,e,i,r){let s=Rt+tf,o=s+2.8,a=ir,h=8869425;n.b(0,(i+s)/2,-4.08,14,s-i,8.16,r,De),n.b(0,(o+e)/2,-4.08,14,e-o,8.16,r,De);for(let c of[-1,1]){n.b(c*5.48,s+1.4,-4.08,3.04,2.8,8.16,r,De),n.b(c*2.62,s+1.4,-.06,2.69,2.8,.14,r,De),n.b(c*1.28,s+1.39,.055,.117,2.78,.29,dn),n.b(c*1.25,s+1.39,.214,.048,2.78,.037,a,Q),n.b(c*2.64,s+1.4,-.142,2.66,2.8,.06,6776930,K),n.b(c*2.64,s+1.41,-.18,1.44,1.59,.075,dn);for(let l=-4;l<=4;l++)n.b(c*2.64,s+1.5+l*.16,-.23,1.38,.11,.055,vi,0,.38)}n.b(0,s+1.4,-6.82,8,2.8,2.61,4409669,K),n.b(0,s-.017,-2.66,7.96,.038,5.62,6309685,K),n.b(0,s+2.77,-2.66,7.96,.09,5.65,8291199,K),n.b(0,s+2.6,.108,2.62,.41,.207,dn),n.label(0,s+2.61,.226,2.39,.338,t.dispatch),n.b(0,s+2.48,-.128,1.2,.36,.14,dn),n.label(0,s+2.48,-.21,1.06,.279,t.exit,Vo);for(let c of[-1,1]){n.b(c*3.526,s+1.18,-2.98,.818,2.36,3.92,dn);for(let d=0;d<5;d++){let f=-1.41-.775*d;n.b(c*3.48,s+1.18,f,.75,2.28,.737,d===1?3428948:5138021);for(let g of[1.88,1.98,2.08,.26,.36])n.b(c*3.087,s+g,f,.036,.036,.43,dn);n.b(c*3.07,s+1.16,f+.25,.065,.25,.061,Ey),n.b(c*3.088,s+1.646,f,.028,.1,.217,13354670)}let l=c===1?-4.1:-1.44;n.b(0,s+2.66,l,2.41,.096,.35,dn);for(let d of[-1,1])n.b(0,s+2.6,l+d*.083,2.21,.05,.046,om,Q)}n.b(0,s+.5,-4.998,4.55,1,.99,h,K),n.b(0,s+1,-4.98,4.69,.091,1.11,12430733,K),n.b(0,s+1.93,-5.452,3.15,1.11,.11,dn),n.label(0,s+2.08,-5.389,2.71,.56,t.power);for(let c=-3;c<=3;c++)n.b(c*.608,s+.51,-4.486,.58,.78,.041,vi),n.b(c*.608,s+.802,-4.45,.24,.054,.092,10593184);for(let c of[-1,1]){n.b(1.45*c,s+1.31,-4.931,.91,.51,.68,dn),n.b(1.45*c,s+1.32,-4.576,.72,.29,.055,h);for(let l=-2;l<=2;l++)n.b(1.45*c+l*.11,s+1.31,-4.54,.061,l%2?.11:.19,.035,a,Q)}n.b(0,s+1.059,-4.76,.721,.034,.51,dn)}function hm(n,t){for(let e of[-1,1]){n.b(1.193*e,1.895,-1.845,.059,.89,1.74,rm),n.label(e*1.228,1.99,-1.845,1.69,.426,t.power,e*Vo/2),n.b(e*1.231,1.615,-1.845,.025,.066,1.69,ir,Q),n.b(e*1.194,.99,-.52,.079,.414,4.13,rm);for(let i=0;i<3;i++){let r=-2.416+i*.592;n.b(e*1.237,1.196,r,.069,.483,.555,11974310),n.b(e*1.28,1.297,r,.024,.07,.18,dn)}n.label(e*1.225,1.062,.49,.58,.36,t.unit,e*Vo/2);for(let i=0;i<4;i++)n.b(e*(.15+i*.259),1.113,-2.791,.184,.62,.04,i%2?am:ir,0,0,0,e*.57);n.b(.89*e,2.428,.77,.23,.174,.324,ir,Q),n.b(.63*e,2.42,1.02,.177,.062,.063,om,Q)}n.b(0,2.345,.883,2.04,.08,.468,dn),n.b(0,2.462,.95,1.42,.138,.16,ir,Q),n.label(0,1.522,1.275,.93,.237,t.power);for(let e of[-2.38,-1.11,.43])n.b(0,2.666,e,2.21,.067,.081,vi);for(let e of[-1,1])n.b(.834+.23*e,2.726,-.938,.072,.122,3.722,12742691);for(let e=0;e<12;e++)n.b(.834,2.726,-2.61+.3*e,.453,.048,.055,12174008);n.b(0,1.756,-2.804,1.58,1.36,.132,dn),n.label(0,2.275,-2.88,1.279,.222,t.power,Vo);for(let e=-2;e<=2;e++){n.c(e*.234,1.664,-2.883,.174,.657,.173,vi);for(let i of[1.47,1.86])n.c(e*.234,i,-2.883,.176,.093,.176,Ay,Q)}}function um(n,t,e){let i=new Ht;i.ring(0,.126,0,.303,.303,.47,ir,Q),i.b(0,-.123,0,.056,.311,.039,ir,Q);for(let o of[-.234,-.146])i.b(.047,o,0,.103,.044,.038,ir,Q);i.b(-.139,-.088,0,.161,.223,.043,am,0,0,0,-.28);let r=i.mesh(t);r.position.set(-14.92,5.714,no.z),n.add(r),i=new Ht,i.b(0,0,0,1.428,.981,.061,vi);for(let o=-5;o<=5;o++)i.b(0,.083*o,-.037,1.392,.021,.034,8486770);i.b(0,0,-.078,.78,.44,.05,dn),i.label(0,.04,-.11,.684,.309,e.live,Vo),i.b(0,-.179,-.112,.612,.033,.036,16737070,Q);let s=i.mesh(t);return s.position.set(Wn.x,1.668,Wn.z-.172),n.add(s),o=>{r.visible=o.task==="search",r.position.y=5.725+.062*Math.sin(o.time*2.83),r.rotation.y=Vo*.5+.7*Math.sin(o.time*1.83);let a=o.task==="open"?Math.max(0,Math.min(1,(o.notice-2.76)/.64)):1;s.scale.y=a,s.position.y=1.668+.49*(1-a),s.visible=a>.005}}var ws=Math.PI,Mn=2106666,Cy=8489614,Ry=1185563;function Ho(n,t,e,i){let r=e?1252127:1517107,s=e?5524809:Cy,o=e?K:0,a=[0,0,1],h=[0,1,0],c=[[-2.262,.786,.916],[-2.19,.92,.981],[-1.942,.975,1.012],[-1.45,1.001,1.022],[-.61,1.018,1.021],[.76,.961,1.02],[1.235,.941,1.016],[1.97,.843,.995],[2.2,.771,.931],[2.255,.66,.843]];for(let l=1;l<c.length;l++){let[d,f,g]=c[l-1],[p,m,x]=c[l];n.panel([-.79,f,d],[.79,f,d],[.79,m,p],[-.79,m,p],h,t,o);for(let u of[-1,1]){let b=[u,.5,0];n.panel([.79*u,f,d],[u*g,f-.079,d],[u*x,m-.079,p],[.79*u,m,p],b,t,o),n.panel([u*g,f-.079,d],[u*g,.642,d],[u*x,.642,p],[u*x,m-.079,p],b,t,o),n.panel([u*g,.642,d],[u*g*.955,.305,d],[u*x*.955,.305,p],[u*x,.642,p],b,t,o),n.line([u*g,.648,d],[u*x,.648,p],.024,Mn,0,!0)}}n.b(0,.44,0,1.74,.43,4.44,Mn),n.b(0,.547,-2.231,1.803,.494,.081,t,o),n.b(0,.507,2.234,1.696,.34,.084,t,o),n.b(0,.333,0,1.99,.116,2.071,t,o),n.panel([-.946,.981,-1.552],[.946,.981,-1.552],[.787,1.512,-.807],[-.787,1.512,-.807],[0,1,-1],r,Ze),n.panel([-.938,.925,1.209],[.938,.925,1.209],[.782,1.498,.411],[-.782,1.498,.411],[0,1,1],r,Ze),n.panel([-.787,1.515,-.807],[.787,1.515,-.807],[.782,1.501,.411],[-.782,1.501,.411],h,t,o);for(let l of[-1,1]){let d=[l,0,0];n.panel([l*.946,.981,-1.552],[l*.938,.925,1.209],[l*.782,1.498,.411],[l*.787,1.512,-.807],d,r,Ze),n.panel([l*.964,.951,-1.578],[l*.967,.937,-1.236],[l*.796,1.515,-.634],[l*.785,1.517,-.811],d,t,o),n.line([l*.954,.918,1.232],[l*.78,1.498,.41],.068,t,0,!0),n.line([l*.958,.949,-1.57],[l*.786,1.51,-.796],.079,t,0,!0),n.line([l*.787,1.505,-.814],[l*.782,1.498,.401],.047,t,0,!0),n.line([l*.956,.945,-.345],[l*.789,1.507,-.255],.093,Mn,0,!0),n.line([l*.955,.986,-1.53],[l*.955,.915,1.23],.035,s,0,!0),n.line([l*.969,.929,1.24],[l*.969,.78,2.07],.021,Mn,0,!0),n.line([l*.56,.958,1.16],[l*.72,.852,1.958],.016,s,0,!0),n.line([l*.177,1.003,1.143],[l*.74,.964,1.123],.024,Mn,0,!0),n.b(1.024*l,.993,.88,.188,.062,.115,Mn),n.b(1.13*l,1.042,.903,.166,.115,.165,t,0,0,l*.14),n.b(1.13*l,1.046,.833,.154,.092,.032,s,Ze,0,l*.14);for(let f of[-.962,-.32,.935])n.line([1.025*l,.869,f],[1.024*l,.673,f],.016,Mn,0,!0),n.line([1.024*l,.673,f],[.984*l,.364,f+.031],.014,Mn,0,!0);for(let f of[-.765,-.15])n.b(1.028*l,.797,f,.035,.044,.191,s);for(let f of[-1.471,1.388]){n.c(1.016*l,.4,f,.858,.044,.858,790547,0,0,0,ws/2);let g=p=>[1.046*l,.394+Math.sin(p)*.437,f+Math.cos(p)*.437];for(let p=0;p<10;p++)n.line(g(p*ws/10),g((p+1)*ws/10),.044,t,0,!0);n.c(.982*l,.377,f,.753,.201,.753,Ry,0,0,0,ws/2),n.c(1.088*l,.377,f,.47,.024,.47,Mn,0,0,0,ws/2),n.ring(1.104*l,.377,f,.491,.491,.178,s,0,0,ws/2),n.c(1.127*l,.377,f,.146,.047,.146,s,0,0,0,ws/2);for(let p=0;p<7;p++){let m=2*ws*p/7;n.b(1.116*l,.377+.125*Math.sin(m),f+.125*Math.cos(m),.034,.042,.164,s,0,-m)}}n.b(l*.696,.675,2.193,.539,.197,.128,Mn,0,0,l*.256),n.b(l*.693,.679,2.21,.525,.154,.131,e?Mn:11059146,Ze,0,l*.256),n.b(l*.912,.68,2.145,.066,.135,.151,e?Mn:12608293,0,0,l*.256),n.b(l*.731,.789,-2.222,.434,.18,.11,Mn,0,0,-l*.124),n.b(l*.731,.797,-2.237,.391,.14,.127,e?Mn:9381659,e?0:Q,0,-l*.124),n.b(l*.714,.818,-2.304,.242,.031,.021,e?Mn:14834233,0,0,-l*.124)}n.b(0,.601,2.253,.862,.327,.091,Mn);for(let l=0;l<5;l++)n.b(0,.518+l*.051,2.301,.838,.019,.031,s);n.b(0,.38,2.262,1.79,.176,.161,t,o),n.b(0,.413,-2.268,1.884,.171,.146,t,o),n.b(0,.29,2.297,1.708,.073,.091,Mn),n.b(0,.281,-2.248,1.645,.086,.101,Mn),n.b(0,.763,-2.279,.974,.045,.03,s),e?n.panel([-.7,.976,1.169],[-.467,1.352,.651],[-.214,1.41,.558],[-.258,.967,1.171],a,790807):(n.label(0,.426,2.349,.407,.152,i),n.label(0,.612,-2.282,.438,.16,i,ws))}var We=Math.PI,$e=3424586,Sn=1252644,Hr=9146766,fm=14999492,is=15180344,kh=12406820,Bh=9977380,dm=2257785,pm=7667663,Vh=16729886,ef=12381439,sr=16765321;function mm(n,t,e){let i=vn(1024,1152),r={};[["lift","FREIGHT   /   01"],["store","B1    BLOCK  UTILITIES"],["route","02    SERVICE TUNNEL"],["car","01    FREIGHT LIFT"],["exit","EXIT   BEHIND   YOU"],["storage","B1  /  STORAGE"],["power","DANGER    480 V"],["lock","INTERLOCK"],["bay","B1"],["toP","P2    \u2192"],["toB","\u2190    B1"],["hot","CAUTION    \u2022    HOT"],["east","P2   /   PARKING"],["west","B1   /   UTILITIES"],["main","MAIN  SWITCHBOARD"],["alley","SERVICE  ALLEY"],["left","\u2190    P2"],["right","B1    \u2192"]].forEach(([v,E],_)=>{let T=_%2*512,S=Math.floor(_/2)*128,w=["hot","power","lock"].includes(v);i.fillStyle=w?"#e6a236":_===8?"#ae431b":_===9||_===12?"#105f6f":"#14262f",i.fillRect(T,S,512,128),i.strokeStyle=i.fillStyle=w?"#172024":"#fff1cc",i.lineWidth=3,i.strokeRect(T+8,S+8,496,112),i.font="900 86px Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(E,T+256,S+69,457),r[v]=v==="bay"?[(T+173)/1024,1-(S+126)/1152,166/1024,124/1152]:[(T+2)/1024,1-(S+126)/1152,508/1024,124/1152]});let o=new ye({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,uniforms:{...t.uniforms,atlas:{value:new Qe(i.canvas)}}}),a=new Ht,h=new Ht,c=.15+-4.6,l=new Ie;n.add(l);function d(v,E,_,T,S,w=0){a.frame(v,E,_,w,()=>{a.b(0,.09,0,T+.18,.17,.39,Sn);for(let C of[-1,1])a.b(0,0,.086*C,T,.055,.085,S,Q);for(let C of[-1,1])a.b(.46*T*C,.22,0,.04,.34,.034,$e)}),e(v,E-.04,_,1.86,S,.32)}function f(v,E,_,T,S){v.b(E,S/2,_,T,S,.105,is);for(let w=0;w<9;w++)v.b(E,.16+w*(S/9),_+.058,T+.025,.128,.014,Sn,0,0,0,.45)}function g(v,E,_,T,S,w){let C=T*We/2;a.frame(v,_,E,C,()=>{for(let I of[-1,1])a.b(I*(S/2+.135),1.42,.04,.3,2.84,.26,Sn),f(a,I*(S/2+.12),.19,.191,2.8);a.b(0,2.94,.075,S+.6,.29,.36,$e),a.b(0,2.785,.198,S,.055,.11,sr,Q),a.b(0,3.31,.106,S+.47,.57,.24,Sn),a.b(-S/2-.435,1.316,.145,.31,.58,.218,$e),a.b(-S/2-.435,1.316,.26,.242,.51,.05,Sn),a.b(-S/2-.435,1.44,.29,.186,.083,.04,sr,Q),a.c(-S/2-.435,1.213,.32,.13,.108,.13,is,0,We/2);for(let I=-7;I<=7;I++)a.b(.19*I,.012,.36,.093,.018,.36,is,0,0,-.42)}),h.label(v+.24*T,_+3.314,E,S+.21,.519,r[w],C),e(v+.31*T,_+2.72,E,2.5,sr,.4)}let p=[0,-4.6].map((v,E)=>{let _=v+.15;g(xe.front,16,_,1,3.2,E?"car":"lift");let T=new Ht;T.b(0,-1.39,0,.11,2.78,3.22,$e);for(let w=0;w<17;w++)T.b(.024,-.08-w*.161,0,.105,.133,3.2,w>11?3557195:5726565,K),T.b(.073,-.04-w*.161,0,.027,.021,3.2,Hr);T.b(0,-2.724,0,.183,.106,3.26,is);for(let w of[-1,1])T.b(.103,-1.38,w*1.49,.076,2.7,.049,Sn);let S=T.mesh(t);return n.add(S),S.position.set(-27.53,_+2.79,16),S}),m=new Ht,x=new Ht;m.b(-29.41,-.096,16,3.87,.192,3.36,$e),m.b(-29.41,2.77,16,3.87,.121,3.37,$e),m.b(-31.36,1.37,16,.13,2.8,3.36,5465438,K);for(let v=-7;v<=7;v++)m.b(-31.26,1.37,16+v*.216,.077,2.71,.067,$e),m.b(-29.42,.004,16+v*.189,3.68,.009,.048,2173744);m.b(-31.19,1.66,16,.09,.89,2.72,Sn),x.label(-31.13,1.84,16,2.48,.43,r.car,We/2),x.label(-31.13,1.471,16,1.76,.242,r.exit,We/2);for(let v of[-1,1]){let E=16+v*1.62;m.b(-29.41,.503,E,3.77,1.01,.122,4544347,K),m.b(-29.41,2.52,E,3.77,.45,.122,$e),m.b(-29.41,1.014,E-v*.069,3.74,.081,.14,is);for(let _=0;_<24;_++)m.b(-31.23+.158*_,1.62,E,.028,1.47,.039,Sn);for(let _=0;_<3;_++)m.b(-31.2+_*1.76,1.36,E,.105,2.73,.16,$e);m.b(-29.48,2.658,16+v*.71,2.68,.058,.14,sr,Q),m.b(-29.42,.012,16+v*1.31,3.6,.017,.076,is),a.b(-29.49,-.61,E+v*.32,4.12,8.64,.18,Sn);for(let _=0;_<10;_++)a.b(-29.5,-4.36+_*.771,E+v*.208,3.65,.061,.082,_%3===0?sr:Hr,_%3===0?Q:0);for(let _ of[-30.89,-28.09])a.b(_,-.61,E+v*.19,.15,8.26,.15,Bh)}a.b(-31.55,-.55,16,.22,8.62,4.12,Sn),a.b(-27.59,-.76,16,.16,1.82,3.49,$e);let u=new Ie;u.add(m.mesh(t),x.mesh(o)),n.add(u);for(let v of $r)a.b(v.x,c-.104,v.z,v.w,.208,v.d,6777705,K),a.b(v.x,-.218,v.z,v.w,.274,v.d,3489863,K);for(let v of ia)a.b(v.x,c+2.1,v.z,v.w,4.31,v.d,6842214,K);for(let v of[-10,10]){let E=v===10?-6.5:16;a.b(v,c+3.55,E,.36,1.62,3.27,$e),g(v,E,c,Math.sign(v),3,"route"),h.label(v-.21*Math.sign(v),c+3.11,E,2.6,.48,v===10?r.east:r.west,-Math.sign(v)*We/2)}let b=[-1,1].map(v=>{let E=new Ht;for(let[T,S]of[[-10,16],[10,-6.5]]){E.b(T,1.39,S+v*.748,.29,2.8,1.51,4740699,K);for(let w of[-1,1]){E.b(T+w*.159,1.895,S+v*.76,.058,.56,.91,Sn);for(let C=-3;C<=3;C++)E.b(T+w*.198,1.89,S+v*.76+C*.116,.04,.56,.056,$e);E.b(T+w*.17,1.124,S+v*.75,.099,.11,1.26,Hr),E.b(T+w*.174,1.36,S+v*.088,.064,2.72,.119,is);for(let C=0;C<8;C++)E.b(T+w*.21,.23+C*.32,S+v*.088,.024,.133,.129,Sn,0,.35)}}let _=E.mesh(t);return _.position.y=c,l.add(_),_}),y=[Vh,pm].map(v=>{let E=new Ht;for(let[T,S]of[[-10,16],[10,-6.5]])E.b(T+Math.sign(T)*.29,c+2.96,S,.085,.084,2.62,v,Q);let _=E.mesh(t);return l.add(_),_});for(let{x:v,z:E,w:_,d:T,h:S,kind:w}of ta){if(a.frame(v,c,E,0,()=>{if(a.b(0,.009,0,_+.13,.016,T+.114,2435884,K),w==="rack"){for(let C of[-1,1])for(let I of[-1,1])a.b(C*(_/2-.055),S/2,I*(T/2-.055),.118,S,.118,dm);for(let C=0;C<3;C++){let I=.18+C*1.025;a.b(0,I,0,_,.134,T,kh);let D=Math.floor(_/1.02);for(let U=0;U<D;U++){let H=.45+(U+3*C)%4*.097,B=-_/2+(U+.5)*_/D;a.b(B,I+.07+H/2,0,_/D-.109,H,T-.27,(C+U)%3?10517326:6321512,K),a.b(B,I+.07+H/2,T/2-.125,.113,H,.033,12496519),a.b(B+.227,I+.218,T/2-.122,.21,.145,.036,fm)}}}else if(w==="switchboard"){let C=Math.round(_/1.2);a.b(0,1.51,0,_,3,T,$e);for(let I=0;I<C;I++){let D=-_/2+(I+.5)*_/C;a.b(D,1.56,-T/2,_/C-.036,2.91,.067,7832960,K),a.b(D,2.36,-T/2-.05,.66,.358,.048,Sn),a.b(D-.14,2.37,-T/2-.077,.219,.175,.027,ef,Q);for(let U=0;U<3;U++)a.b(D+.107+U*.075,2.31,-T/2-.084,.037,.088,.029,U===2?Vh:pm,Q);a.b(D,1.72,-T/2-.09,.29,.374,.119,Sn),a.b(D,1.8,-T/2-.16,.204,.087,.067,kh),a.b(D+.45,1.37,-T/2-.12,.041,.35,.093,Sn);for(let U=0;U<5;U++)a.b(D,.42+U*.09,-T/2-.051,.74,.041,.04,$e);a.c(D,3.53,0,.17,1.12,.17,Hr)}}else if(w==="column"){a.b(0,2.06,0,_,4.12,T,7895417,K),a.b(0,1.65,0,_+.026,.96,T+.026,kh);for(let C=0;C<6;C++)a.b(0,.133+.177*C,0,_+.04,.18,T+.04,C%2?is:Sn)}else{a.b(0,S/2,0,_,S,T,10055240,K);for(let C of[-1,1])a.b(C*(_/2-.081),S/2,0,.141,S+.023,T+.041,12883813),a.b(0,S/2,C*(T/2-.081),_+.041,S+.023,.141,12292191),a.b(C*.221*_,S/2,0,.05,S+.048,T+.056,$e),a.line([-.37*_,.13,C*(T/2+.026)],[.37*_,S-.13,C*(T/2+.026)],.082,12028761,0,!0)}}),w==="switchboard"){h.label(v,c+3.48,E-.74,3.87,.49,r.main,We);for(let C of[-1,1])h.label(v+C*_*(.5-1.5/Math.round(_/1.2)),c+1.25,E-.71,.76,.262,r.power,We)}if(w==="rack"&&h.label(v,c+3.19,E+.73,3.15,.43,r.storage),w==="column")for(let C of[-1,1])h.label(v+C*.409,c+1.65,E,.71,.67,r.bay,C*We/2),h.label(v,c+1.65,E+C*.409,.71,.67,r.bay,C<0?We:0)}for(let v of[-23,-15])for(let E of[11.4,16,20.6])d(v,c+3.57,E,2.79,v<-20?sr:ef,We/2);for(let v of[-26.4,-21.75,-15.75,-11.31])a.b(v,c+3.94,16,.31,.349,13.94,$e);for(let v of[-1,1]){a.b(-18.75,c+.007,16+v*1.33,17.48,.012,.074,is);for(let E=0;E<3;E++)a.c(-18.75,c+3.61,16+v*(1.74+E*.34),.194,17.47,.194,E===0?Bh:Hr,0,0,0,We/2);for(let E=0;E<2;E++)a.b(-18.75+v*8.716,c+1.41,11.8+E*8.4,.078,.77,4.69,kh)}h.label(-10.094,c+1.462,11.75,3.42,.664,r.store,-We/2),h.label(-27.399,c+1.462,11.75,3.06,.664,r.alley,We/2);function M(v,E,_,T){a.frame(v,c,E,T,()=>{a.b(0,.006,0,_,.011,.443,$e);for(let w=0;w<Math.floor(_*4);w++)a.b(-_/2+.126+w*.25,.014,0,.053,.008,.39,Sn);for(let w of[-1,1])a.b(0,.009,w*1.183,_,.015,.064,is),a.b(0,.904,w*1.477,_,.25,.057,dm),a.b(0,1.09,w*1.475,_,.059,.064,fm),a.c(0,2.48,w*1.355,.17,_,.17,w<0?Bh:Hr,0,0,0,We/2),a.c(0,2.83,w*1.382,.107,_,.107,Hr,0,0,0,We/2);let S=Math.ceil(_/4.45);for(let w=0;w<S;w++){let C=-_/2+(w+.5)*_/S;for(let I of[-1,1])a.b(C,1.76,I*1.432,.14,3.52,.139,$e),a.c(C,2.48,I*1.355,.233,.12,.233,Sn,0,0,0,We/2),a.b(C,.33,I*1.34,.24,.081,.063,sr,Q);a.b(C,3.42,0,.31,.21,3,$e),a.b(C,3.26,0,.116,.083,1.914,ef,Q)}})}M(-7.25,16,5.5,0),M(-3,4.75,19.5,We/2),M(4.25,-6.5,11.5,0);for(let[v,E]of[[-3,16],[-3,-6.5]])d(v,c+3.31,E,1.98,sr);h.label(-1.536,c+1.72,16,2.13,.822,r.left,-We/2),h.label(-3,c+1.72,-7.963,2.13,.822,r.toP),h.label(-4.46,c+1.72,-6.5,2.13,.822,r.toB,We/2),h.label(-3,c+1.72,17.46,2.13,.822,r.right,We);for(let v of[-1,1]){for(let _ of[1,8.5])a.b(-3+v*1.44,c+1.73,_,.158,.654,1.49,$e),h.label(-3+v*1.352,c+1.73,_,1.39,.535,_===1?v===1?r.left:r.toP:v===1?r.right:r.toB,-v*We/2);let E=-3+v*1.329;a.c(E,c+2.09,4.75,.101,.83,.101,Bh),a.c(E-v*.093,c+1.74,4.75,.208,.28,.208,$e,0,0,0,We/2),a.ring(E-v*.231,c+1.74,4.75,.47,.47,.21,Vh,0,0,We/2),a.b(E-v*.231,c+1.74,4.75,.062,.388,.051,Vh)}return l.add(a.mesh(t),h.mesh(o)),v=>{u.position.y=.15+v.height,p.forEach((_,T)=>{let w=v.height===(T?-4.6:0)?v.door:0;_.visible=w<1,_.scale.y=Math.max(.001,1-w)});let E=v.tunnel;b.forEach((_,T)=>{_.position.z=(T?1:-1)*1.64*E*E*(3-2*E),_.visible=!v.linked}),y[0].visible=!v.linked,y[1].visible=v.linked}}var Hh=Math.PI,qn=15135733,On=16761189,nf=2562073,Gh=8730916,ss=1185565,nc=4454111,sf=16746287,rf=16772028,ic=1,we=2,Wh=3,Py=4,Iy=5,Ly=7;function Dy(){let n=vn(1024,512);n.textAlign="center",n.textBaseline="middle";function t(i,r,s,o){let a=n.createLinearGradient(0,i,0,i+r);a.addColorStop(0,o),a.addColorStop(.47,s),a.addColorStop(1,o),n.fillStyle=a,n.fillRect(0,i,1024,r)}t(0,199,"#034341","#02171d"),n.fillStyle="#e2fff2",n.shadowColor="#1dfde3",n.shadowBlur=18,n.font="italic bold 162px Georgia,serif",n.fillText("Night Owl",512,103,770),n.shadowBlur=0;for(let i of[72,952])n.fillStyle="#ffce72",n.font="74px serif",n.fillText("\u2726",i,100);t(202,152,"#fff3c7","#e29f59"),n.fillStyle="#7f231d",n.fillRect(10,213,105,130),n.fillStyle="#fff1c3",n.font="bold 62px Arial,sans-serif",n.fillText("A1",62,280),n.fillStyle="#341a19",n.font="bold 69px Arial,sans-serif",n.fillText("STRATOSPHERIC DOGFIGHT",566,255,850),n.font="bold 38px monospace",n.fillText("T R O N N A L D    /    3 : 0 2",566,316),t(358,154,"#b73528","#641817"),n.fillStyle="#ffebb6",n.font="bold 101px Georgia,serif",n.fillText("45",512,440);let e=new Qe(n.canvas);return e.anisotropy=4,e}var Uy=`
attribute vec4 coat;
varying vec4 paint;
varying vec3 N,P,W;
varying vec2 st;
void main(){
  paint=coat; st=uv; P=position;
  N=normalize(mat3(modelMatrix)*normal);
  W=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,Ny=`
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
}`;function gm(n,t,e){let{x:i,z:r}=gr,s=new ye({vertexShader:Uy,fragmentShader:Ny,uniforms:{artwork:{value:Dy()},noiseMap:t.uniforms.noiseMap,flash:t.uniforms.flash,running:{value:0},beat:{value:0},playhead:{value:0}}}),o=new Ie;o.position.set(i,rn(i),r),o.rotation.y=Hh,n.add(o);let a=new Ht,h=new Ht,c=new Lr(.5,.5,1,64);function l(x,u,b,y,M,v,E,_=0){x.shape(c,u,b,y,2*M,v,2*M,E,_,Hh/2)}let d=1.392;function f(x,u,b,y,M,v=!0){let E=new $s(x,b,9,54,Hh);if(a.shape(E,0,d,u,1,1,1,y,M),v)for(let _ of[-1,1])a.c(_*x,(d+.14)/2,u,2*b,d-.14,2*b,y,M)}function g(x,u,b,y,M,v){a.shape(new $s(b,y,8,54),0,x,u,1,1,1,M,v)}a.b(0,.74,-.045,1.092,1.304,.693,Gh,ic),l(a,0,d,-.045,.546,.692,Gh,ic),a.b(0,.057,0,1.032,.114,.747,ss);for(let[x,u,b,y]of[[.115,1.136,.783,qn],[.159,1.146,.808,nf],[.197,1.118,.8,On]])a.b(0,x,0,u,.044,b,y,y===nf?ic:we);a.b(0,.8,.307,1.017,1.23,.037,ss),l(a,0,d,.303,.528,.043,ss),f(.541,.319,.019,qn,we),f(.512,.332,.013,On,we),f(.47,.334,.039,nc,Wh),f(.419,.345,.015,qn,we),f(.39,.344,.014,sf,Wh),f(.366,.345,.01,On,we);for(let x of[-1,1]){for(let u of[.249,.275,.865,1.061,1.386])a.b(.464*x,u,.346,.194,u===.249?.072:.023,.09,qn,we);a.b(.465*x,.882,.344,.156,.259,.084,Gh,ic);for(let u=0;u<5;u++)a.b(.465*x,.832+u*.037,.395,.126,.014,.025,On,we);for(let u of[-1,1])a.b(x*.546,.766,u*.225,.015,1.101,.022,On,we);for(let u=0;u<7;u++)a.b(x*.547,.36+.046*u,-.077,.018,.021,.34,ss);for(let u of[.235,.847,1.292])for(let b of[-.27,.27])a.s(x*.549,u,b,.025,.034,.034,qn,we)}for(let x of[-1.23,-.74,0,.74,1.23])for(let u of[-.025,0,.025]){let b=x+u;a.b(.459*Math.sin(b),d+.459*Math.cos(b),.365,.012,.176,.058,u===0?On:qn,we,0,0,-b)}for(let x=-2;x<=2;x++)a.b(x*.026,1.88,.395,.021,.137-.031*Math.abs(x),.04,On,we);let p=1.318;l(a,0,p,.329,.311,.027,604984),g(p,.346,.305,.013,On,we),g(p,.347,.284,.009,nc,Wh),l(a,0,p,.345,.272,.025,ss),l(h,0,0,0,.255,.018,ss,Iy),l(h,0,0,.012,.096,.01,14301218),l(h,0,0,.02,.082,.008,15554354);for(let x of[-1,1])for(let u=0;u<3;u++)h.b(0,x*(.045+u*.009),.027,.092-u*.015,.004,.005,rf);h.label(0,.009,.029,.127,.055,[.385,.001,.23,.295]),l(h,0,0,.034,.012,.012,On,we);let m=h.mesh(s);m.position.set(0,p,.369),o.add(m),l(a,.279,1.473,.373,.053,.082,qn,we),l(a,.279,1.473,.415,.032,.015,nf),a.line([.279,1.473,.431],[.223,1.304,.432],.018,qn,we),a.line([.223,1.304,.432],[.148,1.227,.424],.018,qn,we),a.b(.149,1.227,.422,.044,.078,.032,rf,0,0,0,-.81),a.b(.133,1.211,.438,.043,.02,.013,10625812,0,0,0,-.81),a.b(0,1.655,.359,.562,.126,.065,On,we),a.label(0,1.655,.409,.541,.104,[0,.615,1,.38]);for(let x of[-1,1])for(let u=0;u<3;u++)a.b(x*(.291-.019*u),1.608+u*.036,.39,.041-u*.009,.013,.023,qn,we);a.b(0,.977,.356,.823,.198,.123,Gh,ic),a.b(0,.981,.414,.789,.164,.036,On,we),a.label(0,.988,.437,.745,.118,[0,.315,1,.283]),a.b(0,.897,.408,.782,.058,.077,ss);for(let x=-12;x<=12;x++)a.b(x*.03,.897,.45,.022,.03,.014,Math.abs(x)>9?sf:nc,Ly);a.b(0,.808,.387,.792,.113,.15,qn,we),a.b(0,.822,.454,.752,.081,.056,ss);for(let x=-8;x<=8;x++)a.b(x*.043,.823,.488,.037,.058,.072,(x+8)%5===0?11871773:rf,0,-.32);a.b(0,.482,.332,.697,.56,.02,ss,Py);for(let x of[-1,1]){a.b(x*.348,.482,.342,.027,.579,.048,On,we);for(let u=-5;u<=5;u++){let b=u*.117,y=Math.max(-.273,-.335-b),M=Math.min(.273,.335-b);a.line([x*(b+y),.484+y,.356],[x*(b+M),.484+M,.356],.009,On,we,!0)}for(let u=0;u<2;u++)a.b(x*(.292+u*.031),.485,.374,.015,.554,.041,qn,we);l(a,.459*x,.703,.376,.055,.048,qn,we),l(a,.459*x,.703,.403,.04,.015,On,we),a.b(.459*x,.703,.415,.012,.056,.01,ss)}l(a,0,.487,.369,.085,.051,qn,we),l(a,0,.487,.402,.072,.021,1912374),g(.487,.418,.061,.006,sf,Wh);for(let x=-2;x<=2;x++)a.b(x*.015,.487,.421,.009,.078-Math.abs(x)*.021,.015,On,we);o.add(a.mesh(s));for(let x of[-1,1])e(i+x*.469,1.326,r-.419,.71,nc,.19);return e(i,2.02,r-.411,.89,nc,.24),(x,u,b)=>{s.uniforms.running.value=+x,s.uniforms.playhead.value=u,s.uniforms.beat.value=b,m.rotation.z=-(u*.75%1)*2*Hh}}var tn=Math.PI,zi=3160126,sc=1383973,of=10266533,rr=13933880,Go=14142896,Xh=1665144,rc=10175773,qh=13236991,or=16767371;function zy(){let n=vn(1024,1024),t={};function e(o,a,h,c,l,d,f,g="#ffedc3"){n.fillStyle=f,n.fillRect(h,c,l,d),n.textAlign="center",n.textBaseline="middle",n.font="900 "+Math.floor(d*.77)+"px Arial, sans-serif",n.fillStyle=g,n.fillText(a,h+l*.5,c+d*.54,l*.89),t[o]=[(h+2)/1024,1-(c+d-2)/1024,(l-4)/1024,(d-4)/1024]}let i="#124557",r="#923b1d",s="#17232c";e("down","P2   \u2193   LOWER PARKING",0,0,1024,132,s),e("turn","P2   \u2192",0,132,512,138,i),e("up","\u2190   P1",512,132,512,138,i),e("door","SERVICE   02",0,270,640,106,s),e("lock","LOCKED",640,270,384,106,"#801c14"),e("A","A",0,376,196,184,i),e("B","B",196,376,196,184,r),e("p2","P2",392,376,346,184,s),e("out","P1  \u2191",738,376,286,184,i);for(let o of Kr)e("n"+o.n,String(o.n).padStart(2,"0"),(o.n-1)%5*204,560+Math.floor((o.n-1)/5)*116,204,116,o.z<Jt.end?i:r);return{map:new Qe(n.canvas),uv:t}}function xm(n,t,e,i){let r=zy(),s=new Ht,o=new Ht,{top:a,end:h,half:c,edge:l,outside:d,inside:f,landing:g}=Jt,p=(f+d)/2,m=-4.6+.15;function x(_,T,S,w,C,I,D=0){s.label(_,T,S,w,C,r.uv[I],D)}function u(_,T,S,w,C,I=0){o.frame(_,T,S,I,()=>{o.b(0,.089,0,w+.23,.136,.33,zi);for(let D of[-1,1])o.b(0,0,.087*D,w,.055,.056,C,Q)}),i(_,T-.052,S,1.98,C,.29)}o.frame(l,0,a,-tn/2,()=>{o.b(0,3.115,0,3.46,.52,.42,sc);for(let _=0;_<4;_++)o.b(0,2.793+_*.121,.164,2*c,.104,.146,of);o.b(0,2.706,.142,2*c,.056,.26,rr),o.b(0,2.669,.189,2.51,.029,.09,or,Q);for(let _ of[-1,1]){o.b(_*(c+.083),1.542,.065,.195,2.81,.28,zi),o.b(_*(c+.125),1.526,.211,.221,2.751,.091,rr);for(let T=0;T<9;T++)o.b(_*(c+.125),.285+.304*T,.267,.245,.117,.024,sc,0,0,0,.48*_)}for(let _=-6;_<=6;_++)o.b(_*.192,.153,.33,.106,.014,.294,rr,0,0,-.39)}),x(l-.257,3.049,a,2.97,.413,"down",-tn/2),i(l-.243,2.54,a,2.4,or,.46);let b=[[.003,1.148,.012,.074,rr],[.091,1.3,.185,.146,zi],[.88,1.354,.28,.065,Xh],[1.065,1.34,.045,.082,Go],[1.199,1.289,.053,.074,of],[2.776,1.232,.071,.082,rc]];function y(_,T,S,w,C,I){let D=Math.atan2(C-w,S),U=Math.hypot(C-w,S);o.frame(_,.15+w,T,I,()=>{let H=(B,tt,W,ot,ft,bt=0)=>{o.b(S/2,(C-w)/2+B,tt,U,W,ot,ft,bt,0,0,D)};H(-.091,0,.171,2*c,7172209,K),H(3.281,0,.208,2*c,3751749,K);for(let B of[-1,1]){for(let[tt,W,ot,ft,bt]of b)H(tt,B*W,ot,ft,bt);for(let tt=0;tt<5;tt++){let W=(tt+.5)/5;o.b(W*S,W*(C-w)+.37,B*1.335,.158,.066,.09,or,Q)}}for(let B=0;B<Math.floor(U*2);B++){let tt=(B+.5)/Math.floor(U*2);o.b(tt*S,tt*(C-w)+.002,0,.038,.013,2.06,4410705,K,0,0,D)}})}y(l,a,f-l,0,g,0),y(p,a+c,h-a-2*c,g,-4.6,-tn/2);for(let _ of[...na,...uu]){let{x:T,z:S,w,d:C,h:I,bottom:D}=_;o.b(T,(D+I)/2+.15,S,w,I-D,C,5791073,K)}o.b(p,g+.055,a,2*c,.19,2*c,6711913,K),o.b(p,g+3.427,a,2*c,.2,2*c,zi),o.b((d+ke.east)/2,m-.098,h,d-ke.east,.196,2*c,6841958,K),o.b((d+ke.east)/2,m+3.392,h,d-ke.east,.204,2*c,zi),o.b(27.03,m+3.826,h,.19,1.074,2*c,5002844,K);let M=f-ke.east,v=(f+ke.east)/2;for(let _ of[-1,1])for(let[T,S,w,C,I]of b)o.b(v,m+T,h+_*S,M,w,C,I);for(let{z:_,sign:T,y:S}of Jr){let I=function(D,U,H,B,tt=0,W=C,ot=tn/2,ft){let bt=new ri(1,H,Math.ceil(ot*16)),{position:qt,normal:Wt,uv:me}=bt.attributes;for(let $=0;$<qt.count;$++){let nt=W+(.5-me.getX($))*ot,k=Math.sin(nt),G=Math.cos(nt);qt.setXYZ($,D*k,qt.getY($),D*G),Wt.setXYZ($,-k,0,-G)}(ft?s:o).shape(bt,f,w+U,_,1,1,1,B,tt,0,0,0,ft?r.uv[ft]:void 0),bt.dispose()};var E=I;let w=S+.15,C=tn/2-T*tn/4;I(Ci,1.65,3.46,5791073,K);for(let[D,U,H,B,tt]of b){let W=c+U-B/2;if(D>.02&&I(W,D,H,tt),D<.2){let ot=new Ga(W,W+B,28,1,T<0?0:-tn/2,tn/2);o.shape(ot,f,w+D+H/2,_,1,1,1,tt,0,-tn/2),ot.dispose()}}for(let D of[-1,1]){let U=C+D*.387;I(Ci-.026,1.72,.84,zi,0,U,.702),I(Ci-.043,1.72,.75,16777215,Z0,U,.67,D===-1?"turn":"up")}for(let D=0;D<4;D++){let U=C+(D-1.5)*.396;I(Ci-.039,.37,.073,or,Q,U,.063)}o.c(f,w+1.57,_,.31,3.22,.31,zi);for(let D of[.29,.55,.81,1.07])o.c(f,w+D,_,.32,.11,.32,rr)}u(30.02,2.02,a,1.69,or,tn/2),u(p,g+3.141,a,1.83,qh),u(p,-.19,-11.37,1.67,or),u(p,m+3.17,h,1.63,or),u(28.84,m+3.15,h,1.77,qh,tn/2),o.b(18.45,m-.1,h,16.9,.2,34,6645866,K),o.b(18.45,-.049,h,16.93,.114,34,4277836,K);for(let _ of[-22,-19.3,-16.6,-13.9,-11.2,-8.5,-4.5,-1.8,.9,3.6,6.3,9]){for(let T of[12.84,24.06])o.b(T,m+.006,_,5.17,.011,.077,Go);o.b(18.45,m+.004,_,5.99,.008,.023,3422010)}for(let _ of Kr){let T=_.side?1:-1,S=T>0?26.883:10.017,w=_.z<h?Xh:rc;o.b(S,m+1.381,_.z,.052,.903,2.707,w),o.b(S,m+1.925,_.z,.062,.073,2.71,Go),o.b(_.x+1.899*T,m+.068,_.z,.185,.14,1.58,4475725,K);for(let C of[-1,1])o.b(_.x+1.899*T,m+.144,_.z+.48*C,.191,.021,.251,rr);x(S-.038*T,m+1.386,_.z,1.23,.687,"n"+_.n,-T*tn/2)}for(let _ of[-1,1]){let T=h+_*16.966,S=_<0?Xh:rc;o.b(18.45,m+1.38,T,16.85,.92,.092,S),o.b(18.45,m+1.93,T,16.85,.071,.094,Go),x(18.45,m+2.27,T-_*.068,3.07,1.62,"p2",_<0?0:tn);for(let w of[12.68,24.22]){o.b(w,m+2.39,T-.087*_,3.38,1.211,.123,zi);for(let C=0;C<8;C++)o.b(w,m+1.92+.135*C,T-.163*_,3.21,.055,.112,sc)}for(let w=0;w<6;w++){let C=h+_*(3.28+w*2.19);o.b(18.45,m+.01,C,.09,.012,.94,rr)}for(let w of[16.67,20.28]){let C=w<18?-1:1;o.b(w,m+.012,h+_*6,.153,.013,1.51,Go);for(let I of[-1,1])o.b(w+I*.218,m+.013,h+_*6+C*.569,.135,.015,.714,Go,0,I*C*.752)}}for(let _=0;_<6;_++){let T=-20.665+_*5.67;for(let S of[14,18.45,22.9])u(S,m+3.62,T,2.24,S===18.45||T<h?qh:or,tn/2)}for(let _ of[11.32,16.63,20.27,25.58]){for(let T of[-.14,.14])o.c(_+T,m+3.766,h,.14,33.95,.14,T<0?rc:zi,0,tn/2);for(let T=0;T<11;T++)o.b(_,m+3.671,-22+T*3.11,.54,.06,.095,of)}for(let _ of[-19.3,-11.2,-1.8,6.3]){o.b(18.45,m+4.057,_,16.93,.56,.74,5725797,K),o.b(18.45,m+.011,_,1.64,.018,.321,sc);for(let T=-8;T<=8;T++)o.b(18.45+T*.091,m+.022,_,.033,.019,.3,zi)}for(let{x:_,z:T,w:S}of $o){let w=T<h?Xh:rc;o.b(_,m+2.09,T,S,4.18,S,9670795,K),o.b(_,m+3.681,T,S+.38,.26,S+.38,7828849,K),o.b(_,m+.585,T,S+.023,1.17,S+.023,sc),o.b(_,m+1.68,T,S+.02,1.036,S+.02,w);for(let C=0;C<4;C++)o.b(_,m+.23+.244*C,T,S+.038,.107,S+.038,rr);for(let C of[-1,1])x(_,m+1.71,T+C*.375,.62,.66,T<h?"A":"B",C>0?0:tn),x(_+C*.373,m+1.71,T,.608,.389,"p2",C*tn/2)}for(let _ of Jo)o.b(_.x,m+.013,_.z,4.47,.019,2.044,2435628,K),o.frame(_.x,m+.013,_.z,_.side?-tn/2:tn/2,()=>Ho(o,_.paint,!1,e.plate));for(let{x:_,z:T,w:S,d:w,h:C}of jo)o.frame(_,m,T,0,()=>{o.b(0,C/2,0,S,C,w,9003844,K);for(let I of[.103,C-.097])o.b(0,I,0,S+.055,.123,w+.059,11634003);o.b(.256*S,C/2,0,.045,C+.04,w+.091,zi);for(let I of[-1,1])o.b(I*(S*.5-.113),C*.5,0,.121,C+.025,w+.053,11370837),o.b(0,C*.5,I*(w*.5-.115),S+.059,C+.023,.121,11634268),o.line([-.38*S,.15,I*(w/2+.024)],[.38*S,C-.15,I*(w/2+.024)],.074,12094554,0,!0),o.line([I*(S/2+.024),.15,-.38*w],[I*(S/2+.024),C-.15,.38*w],.074,12094554,0,!0);o.label(0,C*.653,w*.5+.058,S*.52,.212,e.electric)});x(26.863,m+3.678,h,2.038,.611,"out",-tn/2);for(let _ of[-1,1])o.b(26.883,m+1.64,h+_*1.41,.099,3.27,.071,qh,Q);n.add(o.mesh(t)),n.add(s.mesh(new ye({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,uniforms:{...t.uniforms,atlas:{value:r.map}}})))}var Yn=Math.PI,pn=1448735,mn=3291457,kn=11384498,Yh=1316120,Ts=12333092,Zn=15181097,Mi=2251662,af=12709375,oc=16767634,Gr=13287330;function bm(n,t,e,i){let r=new Ht,{x:s,carZ:o,parts:a,bay:h,rise:c}=Ft,l=.15,d=l+c,[f,g,p,m]=gu;function x(b,y,M,v,E,_=0){r.frame(b,y,M,_,()=>{r.b(0,.065,0,v+.14,.09,.29,mn);for(let T of[-.076,.076])r.b(0,0,T,v,.052,.052,E,Q)}),i(b,y-.06,M,2.3,E,.33)}function u(b,y,M,v){r.b(b,y+.145,M,.195,.29,.155,v),r.b(b,y+.305,M,.145,.044,.116,v),r.b(b+.045,y+.347,M,.074,.04,.09,pn),r.b(b,y+.15,M+.08,.162,.113,.011,Gr),r.b(b,y+.164,M+.088,.157,.035,.007,Mi)}r.b(s,.144,17.375,7.78,.024,16.65,7566452,K),r.b(s,4.692,22.12,8.48,.18,7.66,4804436,K),r.b(s,3.89,h+.04,7.8,1.61,.26,mn);for(let b of[-1,1]){let y=b<0,M=y?a:h,v=y?oc:af;r.frame(s,0,M,y?0:Yn,()=>{for(let _ of[-1,1]){let T=_*(Ft.width*.5+.055);r.b(T,1.69,0,.16,3.16,.32,pn),r.b(T,1.69,.16,.119,3.12,.06,kn);for(let S=0;S<4;S++)r.b(T,.31+S*.22,.195,.12,.1,.013,Zn)}r.b(0,3.25,0,6.28,.5,.37,pn);for(let _=0;_<6;_++)r.b(0,2.87+_*.097,.17,5.94,.083,.105,6515041);r.b(0,2.804,.153,6,.065,.16,mn),r.b(0,2.777,.196,5.77,.027,.047,v,Q),r.b(0,3.111,.24,1.77,.51,.09,pn),r.label(0,3.111,.289,1.68,.45,y?e.parts:e.bay),r.b(0,.161,0,5.94,.01,.134,kn);for(let _=-10;_<=10;_++)r.b(_*.275,.164,-.21,.165,.014,.127,Zn,0,0,-.37)}),x(s+b*2.12,3.3,16,1.72,oc,Yn/2);let E=s+b*3.86;for(let[_,T]of[[11.28,4.44],[22.09,7.18]])r.b(E,.7,_,.074,1.1,T,2966091,K),r.b(E,1.37,_,.08,.147,T,Ts),r.b(E,1.502,_,.081,.052,T,Gr),r.b(E,.225,_,.12,.15,T,pn),r.line([E-b*.067,2.69,_-T/2],[E-b*.067,2.69,_+T/2],.049,Zn);r.b(s+b*1.342,.163,21.87,.08,.012,6.32,Zn),r.b(s+b*1.69,.163,24.995,.73,.012,.08,Zn),r.b(s+b*2.59,4.48,22,.146,.25,7.31,mn);for(let _ of[20.06,24.19])x(s+b*2.59,4.22,_,2.43,af,Yn/2)}for(let b of[11.38,13.2,15.77,18.04,21.09,23.68])r.b(s,.157,b,7.65,.002,.023,4605256,K);for(let b of[-2.71,2.71])r.b(s+b,.1575,17.35,.021,.003,16.59,4736322,K);for(let[b,y,M,v]of[[.08,20.56,1.05,.6],[-.36,20.62,.42,.32],[.2,20.81,.32,.25],[.56,20.67,.22,.19],[-.21,21.07,.21,.14],[-.29,21.25,.1,.08],[-2,23.07,.26,.22],[2.26,19.84,.36,.29],[2.36,19.97,.14,.2]])r.c(s+b,.16,y,M,.003,v,.2<M?3881010:4670530,K,0,y);r.b(s,.161,19.29,2.09,.009,.32,pn);for(let b=-13;b<=13;b++)r.b(s+.075*b,.169,19.29,.03,.012,.3,mn);r.b(s,1.08,25.67,7.72,1.83,.075,2702921,K),r.b(s,1.99,25.65,7.74,.18,.065,Ts),r.b(s,2.146,25.65,7.74,.046,.065,Gr),r.label(s,1.38,25.618,3.24,.56,e.shop,Yn),r.label(-10.436,2.084,23.08,2.015,.6,e.service,-Yn/2),x(s,4.195,19.17,3.52,af),x(s,3.99,25.14,2.45,oc),r.frame(f.x,0,f.z,0,()=>{r.b(0,.66,-.36,7.69,1,.21,pn),r.b(0,1.164,0,7.68,.106,.932,9397824,K),r.b(0,1.132,.455,7.68,.036,.041,kn),r.b(0,1.984,-.392,7.67,1.55,.12,mn);for(let b of[-1,1]){let y=b*1.69;r.b(y,.686,0,1.723,.88,.882,6429209);for(let v of[-.69,.69])r.c(y+v,.24,.322,.18,.104,.18,Yh,0,Yn/2),r.b(y+v,.69,.45,.047,.83,.04,kn);for(let v=0;v<6;v++){let E=.334+v*.136;r.b(y,E,.425,1.315,.127,.069,Ts),r.b(y,E+.024,.471,1.16,.028,.044,kn)}r.b(y,1.96,-.313,1.74,1.28,.049,2437691);for(let v=0;v<8;v++){let E=y+b*(v*.192-.678),_=.772-v*.055;r.ring(E,2.39,-.248,.115,.115,.112,kn),r.c(E,2.41,-.258,.04,.113,.04,pn,0,Yn/2),r.b(E,2.35-_*.5,-.252,.042,_,.032,kn);for(let T of[-1,1])r.b(E+.038*T,2.34-_,-.252,.032,.098,.042,kn,0,0,0,T*.25)}let M=b*3.18;for(let v of[-.593,.593])r.b(M+v,1.455,-.065,.064,2.59,.74,mn);for(let v=0;v<5;v++){let E=.231+.497*v;if(r.b(M,E,-.063,1.18,.062,.73,7765372),r.b(M,E,.31,1.16,.057,.028,Zn),v<2)r.b(M,E+.211,0,1.04,.35,.644,8414022,K),r.b(M,E+.234,.325,.31,.11,.015,Gr);else for(let _=0;_<4;_++)u(M+(_-1.5)*.256,E+.034,.112,[Mi,Ts,Zn][(v+(_>>1))%3])}r.b(M,2.593,.234,1.14,.267,.074,mn),r.label(M,2.593,.276,.91,.24,e.oil),r.b(b*.773,.641,.13,.075,.95,.53,mn)}r.label(0,2.313,-.32,1.51,.421,e.service),r.b(0,1.821,-.209,1.42,.067,.202,pn);for(let b=0;b<9;b++){let y=-.552+b*.138;r.c(y,1.93,-.182,.068,.19,.068,b%3===0?Zn:Ts),r.c(y,1.65,-.182,.021,.335,.021,kn)}r.c(-.432,1.267,.244,.315,.1,.315,Mi),r.b(-.432,1.362,.244,.443,.138,.181,Mi);for(let b of[-.154,.139])r.b(-.432+b,1.426,.244,.104,.18,.23,Mi),r.b(-.432+b,1.521,.244,.11,.038,.247,kn);r.line([-.815,1.378,.244],[-.64,1.378,.244],.046,kn),r.line([-.799,1.243,.208],[-.799,1.485,.28],.021,kn);for(let b=0;b<3;b++)u(1.76+b*.243,1.219,.115,b===1?Zn:Mi);r.b(0,2.796,-.107,7.59,.116,.676,pn)});for(let b of[-1,1])x(s+b*1.865,2.694,9.69,3.48,oc);x(s,3.279,12.15,3.42,oc),r.b(s,4.327,o,2*Ft.post+.43,.238,.363,Mi),r.b(s,4.141,o,3.3,.05,.074,Zn);for(let b of mu){let{x:y,z:M}=b,v=Math.sign(y-s);r.b(y,.204,M,b.w,.105,b.d,mn),r.b(y,2.261,M,.394,4.082,.455,Mi),r.b(y-v*.19,2.132,M,.087,3.738,.261,pn),r.c(y-v*.233,2.129,M,.085,3.698,.085,kn),r.b(y-v*.132,d+.312,M,.349,.79,.541,Mi),r.b(y,1.06,M-.237,.235,1.447,.032,pn);for(let E=0;E<6;E++)r.b(y,.479+.22*E,M-.26,.241,.112,.024,Zn,0,0,0,-.41);r.b(y,3.51,M-.237,.223,.735,.035,Gr);for(let E of[-1,1]){r.b(y+v*.13,.469,M+E*.234,.107,.44,.091,Mi),r.c(y-v*.171,d+.108,M+E*.182,.218,.235,.218,mn);let _=s+v*.769,T=M+E*.874;r.line([y-v*.171,d+.094,M+E*.182],[_,d+.094,T],.15,Zn,0,!0),r.c(_,d+.17,T,.197,.16,.197,pn)}if(r.b(s+v*.69,d+.251,M,.21,.108,2.22,mn),v>0){r.b(y,1.585,M-.291,.278,.546,.158,10067608);for(let E of[-1,1])r.c(y,1.58+E*.106,M-.386,.093,.053,.093,E>0?8388518:Ts,E>0?Q:0,Yn/2);r.c(y+.196,1.098,M,.171,.797,.171,pn),r.line([y+.222,1.396,M],[y+.222,4.337,M],.038,Yh)}}r.frame(s,d,o,Yn,()=>{Ho(r,12666925,!1,e.plate),r.b(0,.298,0,1.684,.122,4.321,pn);for(let b of[-1.471,1.388])r.line([-.98,.342,b],[.98,.342,b],.144,mn),r.b(0,.28,b,.51,.122,.39,mn);r.line([-.376,.265,1.52],[-.376,.265,-2.248],.079,kn),r.c(-.376,.29,-1.698,.199,.632,.199,7829622,0,Yn/2);for(let b=-1;b<=1;b++)r.b(.192,.233,b*.48,.683,.045,.107,mn)}),r.frame(g.x,0,g.z,Yn/2,()=>{for(let b of[-1.86,0,1.86])for(let y of[-.276,.276])r.b(b,1.281,y,.07,2.247,.078,Mi);for(let b=0;b<4;b++){let y=.267+b*.551;r.b(0,y,0,g.d,.088,g.w,mn),r.b(0,y,.35,g.d,.062,.018,Zn);for(let M=0;M<4;M++){let v=(M-1.5)*.899;if(b===2||M===3)for(let E=-1;E<2;E++)u(v+E*.252,y+.045,.193,b===1?Ts:M%2?Mi:Zn);else r.b(v,y+.253,0,.778,.411,.626,9465680,K),r.b(v,y+.246,.316,.091,.404,.01,11836534),r.b(v-.193,y+.29,.32,.212,.098,.012,Gr)}}});for(let b=0;b<5;b++){let y=.303+b*.281;r.c(p.x,y,p.z,p.w-.027,.262,p.d-.027,Yh);for(let M of[-.069,.069])r.c(p.x,y+M,p.z,p.w-.016,.048,p.d-.016,2369065)}r.c(p.x,1.56,p.z,.66,.031,.66,mn),r.c(p.x,1.58,p.z,.514,.019,.514,pn),r.frame(m.x,0,m.z,Yn/2,()=>{r.c(0,.832,0,.685,1.042,.685,Ts);for(let b of[-1,1])r.s(0,.832+b*.519,0,.68,.31,.68,Ts),r.c(0,.832+b*.375,0,.697,.049,.697,pn),r.b(b*.21,.244,0,.093,.171,.46,mn);r.b(0,1.498,0,.701,.075,.466,mn),r.c(.107,1.68,0,.281,.519,.281,pn,0,0,0,Yn/2);for(let b=0;b<5;b++)r.b(-.24,1.56+b*.067,0,.232,.042,.221,kn);r.c(0,1.392,.344,.195,.082,.195,Gr,0,Yn/2),r.b(.014,1.408,.391,.014,.085,.011,pn,0,0,0,-.55);for(let b=0;b<3;b++)r.ring(.12,.893,.315+b*.037,.539,.561,.41,Yh)}),n.add(r.mesh(t))}var en=.15,ae=Rt+en,_m=-Math.PI/2,Fy=-_m,gn=2635065,ar=8950930,cf=12373709,ym=12831933,ac=14147020,Fi=1659468,Zh=1130040,rs=10354653,cc=15771720,lc=16763256,hc=1120800;function vm(n,t,e,i){let r=cn(244),s=new Ht;function o(){n.add(s.mesh(t)),s=new Ht}function a(p,m,x,u,b){s.b(p,m+.061,x,u+.18,.13,.37,gn);for(let y of[-1,1])s.b(p,m-.02,x+y*.083,u,.062,.062,b,Q);i(p,m-.08,x,2.6,b,.31)}function h(p,m,x,u,b,y,M=_m){s.b(p,m,x,.098,b+.1,u+.1,hc),s.label(p+Math.sign(M)*.056,m,x,u,b,e[y],M)}function c(p,m,x,u){for(let[b,y]of[[u,.29*u],[.29*u,u]])s.b(p,m,x,.058,b,y,rs,Q)}for(let[p,m,x,u]of[[X.storeNorth,X.storeSouth,"prescriptions",rs],[X.north,X.south,"stairs",lc]]){let b=(p+m)/2,y=m-p;for(let M of[-1,1]){let v=b+M*(y/2+.025);s.b(10.07,1.65,v,.4,3.17,.164,gn),s.b(9.85,1.62,v,.053,3.06,.086,ar),s.b(9.835,1.57,v-M*.049,.062,2.86,.017,u,Q);for(let E=0;E<5;E++)s.b(9.807,.39+E*.56,v,.025,.042,.04,cf)}s.b(10.22,3.195,b,.59,.686,y+.21,gn),s.c(10.25,3.09,b,.438,y-.056,.438,ar,0,Math.PI/2);for(let M=0;M<4;M++)s.b(9.96,2.786+M*.087,b,.127,.078,y-.08,M===0?ar:5792612);s.b(9.951,2.724,b,.22,.052,y-.05,hc),s.b(10.21,2.742,b,.063,.042,y-.23,u,Q);for(let M of[-1,1])s.b(9.874,2.795,b+M*y*.36,.08,.105,.18,gn);h(9.816,2.952,b,x==="stairs"?1.67:1.87,.334,x),s.b(10.058,.156,b,.21,.023,y-.05,ar),s.b(10.039,.17,b,.048,.012,y-.22,x==="stairs"?cc:Fi)}s.b(14.23,.145,11,8.53,.014,3.8,6451052,K);for(let p of[-1,1])s.b(14.21,.159,11+p*1.46,8.4,.014,.058,8369063),s.b(14.25,3.25,11+p*1.86,8.37,.21,.104,Fi);for(let p of[11.93,16.58])a(p,3.225,11,1.48,rs);for(let[p,m]of[[10.255,.51],[13.48,1.8],[17.93,1.14]])s.b(p,1.77,9.105,m,3.2,.071,5598567,K),s.b(p,1.18,9.155,m,.166,.041,Fi),s.b(p,.279,9.16,m,.22,.061,gn);s.b(13.48,1.996,9.18,1.13,1.13,.083,Zh),s.b(13.48,1.996,9.232,.82,.247,.044,rs,Q),s.b(13.48,1.996,9.234,.247,.82,.044,rs,Q),s.b(14.25,1.76,12.875,8.46,3.34,.078,10267039,K);for(let p of[.27,1.22,2.91])s.b(14.25,p,12.815,8.45,.13,.098,p===.27?gn:Fi);s.b(14.02,2,12.79,2.88,.63,.076,gn),s.label(14.02,2,12.74,2.71,.49,e.pharm,Math.PI),o(),s.b(14.14,.148,6.73,8.17,.015,4.69,ym,Oo);for(let p of[5.48,8.41])s.b(14,.159,p,7.95,.014,.096,Fi);for(let p of[11.36,15.53])a(p,3.288,6.75,2.02,14352368);s.b(14.25,1.785,4.596,8.37,3.27,.065,10993333,K),s.b(14.25,2.829,4.65,8.42,.45,.077,Fi),s.label(13.64,2.825,4.698,1.58,.415,e.firstAid),s.b(18.15,1.77,6.73,.09,3.28,4.3,10992569,K),h(17.819,2.86,6.71,2.12,.476,"prescriptions");let l=[4621452,14846281,13392194,8882346,4228957,6397117];function d(p,m,x,u,b,y){let M=u/b,v=.31,E=l[0];for(let _=0;_<b;_++){if(_%3===0&&(v=.182+r()*.14,E=l[Math.floor(r()*l.length)]),r()<.22)continue;let T=p+(_-(b-1)/2)*M,S=r()>.21?ac:E;_%9===3?(s.c(T,m+v*.4,x,.134,v*.8,.134,10908231),s.c(T,m+v*.85,x,.132,v*.161,.132,cf),s.c(T,m+v*.425,x,.137,v*.345,.137,ym)):(s.b(T,m+v/2,x,M*.89,v,.183,S,K),s.b(T,m+v*.57,x+y*.094,M*.877,v*.28,.012,S===ac?E:ac))}}for(let p of jr){let{kind:m,x,z:u,w:b,d:y,h:M}=p;if(m==="rxShelves"||m==="rxIsland"){let v=m==="rxShelves",E=v?5:3;s.b(x,en+.117,u,b,.233,y,gn),s.b(x,en+M*.5,v?u-.237:u,b,M,.091,Fi);for(let _ of[-1,1])s.b(x+_*(b/2-.032),en+M/2,u,.066,M,y,5862512);for(let _=0;_<E;_++){let T=en+.248+_*(v?.403:.341);s.b(x,T,u,b,.047,y,13488584);for(let S of v?[1]:[-1,1])s.b(x,T,u+S*y*.5,b,.055,.022,3626582),d(x,T+.028,u+S*(y/2-.144),b-.103,v?30:10,S)}if(s.b(x,en+M,u,b+.01,.076,y+.012,Fi),v){s.b(x,en+M-.058,u+.256,b,.021,.044,rs,Q);for(let _=-1;_<=1;_++)s.b(x+_*b/4,en+M/2,u,.042,M,y,6720647)}else c(x-b*.5-.024,.846,u,.489)}else if(m==="rxDrawers"){s.b(x,en+M/2,u,b-.06,M,y,gn);for(let v=0;v<6;v++)for(let E=0;E<6;E++){let _=.454+v*.371,T=u+(E-2.5)*.639;s.b(x-.22,_,T,.061,.345,.607,E===3&&v===2?5399907:10596775),s.b(x-.27,_+.076,T,.054,.048,.224,gn)}}else{s.b(x,en+(M-.06)*.5,u,b-.075,M-.06,y-.07,Zh,K);for(let E of[-1,0,1])s.b(x-b*.5+.021,.673,u+E*.77,.04,.773,.714,Fi);s.b(x,en+M-.04,u,b,.08,y,14801341,K),s.b(x-b*.5,en+M-.104,u,.03,.035,y-.09,rs,Q),c(x-b*.5-.022,.659,u,.51),s.b(x,1.228,u-.54,.429,.103,.632,hc),s.c(x,1.424,u-.54,.083,.36,.083,gn),s.b(x,1.577,u-.54,.089,.456,.678,hc,0,0,0,-.15),s.b(x-.053,1.577,u-.54,.02,.399,.591,2117714,Q,0,0,-.15);for(let E=0;E<4;E++)s.b(x-.099,1.692-E*.066,u-.54,.023,.018,.469-E*.047,10213833,Q);let v=If;s.b(v.x,en+v.y-.018,v.z,.498,.032,.63,gn);for(let E of[-1,1])s.b(v.x+E*.24,en+v.y+.021,v.z,.027,.062,.64,cc),s.b(v.x,en+v.y+.021,v.z+E*.305,.485,.062,.027,cc)}}for(let p=0;p<10;p++)s.b(14.79+r()*.7,.17+p*.001,7.02+r()*1.56,.12,.003,.198,ac,K,0,r()*3);o();let f=X.end-X.start;s.b(14.12,.149,bn,8.26,.02,X.south-X.north,6648429,K),s.b(14.17,2.097,X.south+.025,8.3,4.18,.096,9016976,K),s.b(18.292,5.615,bn,.224,2.828,X.south-X.north,10266017,K),s.b((X.end+10.38)/2,ae+.468,(X.rail+X.north)/2,X.end-10.38,.987,X.north-X.rail,4419427,K),s.b((X.end+10.38)/2,ae+.995,(X.rail+X.north)/2,X.end-10.38,.105,.302,gn),s.b((X.end+10.38)/2,ae+1.05,(X.rail+X.north)/2,X.end-10.38,.032,.25,cc),s.b((X.end+10.38)/2,2.188,X.north+.023,X.end-10.38,4.08,.047,7438971,K);for(let[p,m]of Tc.entries()){let x=m.h+en,u=m.x-m.w*.5;s.b(m.x,en+m.h*.5,m.z,m.w,m.h,m.d,8094076,K),s.b(m.x,x-.027,m.z,m.w+.018,.054,m.d,3489604,K),s.b(u+.019,x+.004,m.z,.046,.014,m.d-.18,14726260),s.b(u-.006,x-.026,m.z,.018,.049,m.d-.18,12554330),s.b(u-.005,x-.151,m.z,.014,.042,m.d-.18,3621953);for(let b of[-1,1]){let y=bn+b*(m.d*.5-.087);s.b(m.x,x+.058,y,m.w+.006,.214,.116,Zh),p%4===1&&(s.b(u-.005,x-.104,y-b*.293,.036,.082,.252,gn),s.b(u-.029,x-.104,y-b*.293,.022,.045,.185,lc,Q))}}for(let p of[-1,1]){let m=bn+p*((X.south-X.north)/2-.185);for(let x of[X.start+.09,X.start+f*.33,X.start+f*.66,X.end-.064]){let u=en+ha(x);s.c(x,u+.55,m,.051,.943,.051,ar),s.c(x,u+.156,m,.112,.076,.112,gn)}s.line([X.start,en+1.041,m],[X.end,ae+1.041,m],.081,13338433),s.line([X.start,en+.586,m],[X.end,ae+.586,m],.035,ar)}s.b(18.14,ae+.667,bn,.091,1.316,X.south-X.north,Fi),s.b(18.07,ae+1.32,bn,.061,.081,X.south-X.north,cc),h(18.079,ae+1.976,bn-.05,1.132,.96,"floorTwo"),a(16.58,6.716,15.28,1.72,lc),a(12.33,6.72,15.28,1.24,lc);for(let p of[-1,1]){let m=bn+p*1.68;s.b(10.76,3.66,m,.46,.2,.2,gn),s.b(10.76,3.623,m,.34,.08,.234,lc,Q)}for(let p of Mu)s.b(p.x,ae-.26,p.z,p.w,.48,p.d,7831160,K),s.b(p.x,ae-.009,p.z,p.w,.026,p.d,9742755,Oo);s.b(14.25,ae+2.767,10.985,8.46,.096,12.03,11186855,K),s.b(14.25,ae+1.39,4.73,8.46,2.8,1.46,7885381,De),s.b(14.25,ae+1.39,17.64,8.46,2.8,.72,7885381,De),s.b(18.309,ae+1.39,9.49,.258,2.8,8.06,11450025,K);for(let[p,m]of[[X.stockNorth,9.72],[12.28,X.south]])s.b(10.39,ae+1.39,(p+m)/2,.159,2.8,m-p,8413528,De),s.b(10.489,ae+1.39,(p+m)/2,.051,2.77,m-p,7902347,K);for(let p of[-1,1]){let m=11+p*1.288;s.b(10.278,ae+1.365,m,.378,2.78,.124,gn),s.b(10.074,ae+1.365,m,.036,2.72,.043,rs,Q),s.b(10.432,ae+1.365,m,.131,2.72,.043,rs,Q)}for(let p of[8.2,13.8,16.6]){s.b(10.525,ae+1.407,p,.038,1.766,1.432,hc);for(let m=0;m<9;m++)s.b(10.56,ae+.687+m*.174,p,.064,.131,1.324,ar,0,0,0,.214)}h(10.097,ae+2.569,11,2.49,.356,"stockroom"),h(10.494,ae+2.569,11,1.044,.369,"exit",Fy),s.b(18.127,ae+.662,9.44,.113,1.303,8.06,Fi),s.b(18.042,ae+1.313,9.47,.064,.083,8.022,cf),h(18.041,ae+1.991,10.93,2.822,.557,"pharm"),c(17.972,ae+.864,10.93,.652);let g=X.stockNorth+.38;s.b(14.32,ae+1.17,g,7.59,2.34,.69,Zh);for(let p=0;p<6;p++){let m=11.206+1.25*p;for(let x=0;x<4;x++){let u=ae+.334+x*.563,b=[7956042,9599326,10656643,5334366][Math.floor(r()*4)];s.b(m,u,g+.144,1.165,.481,.463,b,K),s.b(m+.119,u,g+.383,.126,.485,.012,13219205),s.b(m-.267,u+.048,g+.386,.282,.149,.015,ac),s.b(m-.267,u+.076,g+.4,.212,.025,.017,gn),s.b(m,u-.26,g+.275,1.239,.041,.233,ar)}s.b(m-.615,ae+1.22,g+.37,.062,2.43,.073,gn)}s.label(12.14,ae+2.482,g+.41,1.036,.328,e.supply);for(let p of[12.29,16.16])a(p,ae+2.554,8.21,2.12,14479335),a(p,ae+2.554,11.763,2.12,rs);o()}var wn=Math.PI,xn=3158326,Si=1251358,Es=11320256,An=13145933,Wr=16760177,uc=9175027,Xr=6305578,As=14010280,fc=9976622,Kh=11197183;function Mm(n,t,e,i){let r=cn(122),s=new Ht,o=()=>{n.add(s.mesh(t)),s=new Ht};function a(h,c,l,d,f=1.6){s.b(h,c+.071,l,f+.22,.1,.37,xn);for(let g of[-.086,.086])s.b(h,c,l+g,f,.057,.054,d,Q);i(h,c-.055,l,2.3,d,.42)}for(let{x:h,z:c,w:l,d,h:f,finish:g}of mr){if(g==="stairwell")continue;let p=g==="concrete"||g==="shop";s.b(h,f/2,c,l,f,d,p?6315613:g==="rear"?7557440:7426122,p?K:De)}for(let h of[-1,1]){if(h>0)s.b(18.93,.052,-4.5,17.23,.173,53,6315611,K);else{let c=xt.z-xt.half,l=xt.z+xt.half;for(let[d,f,g,p]of[[-27.545,-10.315,-31,c],[-27.545,-10.315,l,22],[-27.545,xt.lip,c,l],[xt.wall,-10.315,c,l]])s.b((d+f)/2,.052,(g+p)/2,f-d,.173,p-g,6315611,K)}if(h<0)for(let[c,l]of[[-31,-19],[-13.9,Ft.bay]])s.b(-14.25,3.62,(c+l)/2,8.5,.36,l-c,4736837,K);else for(let[c,l]of[[-31,X.north],[X.south,22]])s.b(14.25,3.62,(c+l)/2,8.5,.36,l-c,4736837,K);s.b(18.49*h,8.9,-4.5,.18,10,53,6769475,De);for(let c of[-16,-9,-2,5,12,17])for(let l of[5.9,9.2,12.5])s.b(18.61*h,l,c,.13,1.82,1.32,Si),s.b(18.69*h,l,c,.05,1.61,1.14,r()<.13?12227427:2502713,Ze),s.b(18.76*h,l-.96,c,.52,.12,1.63,xn),s.b(18.74*h,l,c,.055,.056,1.21,xn);o()}for(let{id:h,side:c,z:l,size:d}of Rs){let f=h==="garage",g=h==="diner",p=h==="hotel",m=g?uc:h==="pharm"?10483116:f?Kh:Wr,x=p||h==="rialto";for(let u of f?[10]:[10,18.5]){s.b(c*u,3.31,l,.42,.62,d+.28,x?Xr:xn),s.b(c*u,2.984,l,.43,.042,d+.12,m,Q);for(let b of[-1,1]){let y=l+b*(d/2+.056);s.b(u*c,1.58,y,.44,2.94,.16,x?An:Es),s.b(u*c,1.64,y-b*.062,.46,2.78,.028,m,Q)}u===18.5?(s.label(c*(u+.224),3.31,l,2.67,.49,e[h==="pharm"?"pharm":p?"laurel":g?"diner":h==="auto"?"shop":"theater"],c*wn/2),s.label(c*(u-.224),3.31,l,2.08,.4,e[c>0?"yard":"alley"],-c*wn/2)):s.label(c*10.23,3.29,l,1.21,.42,e.st,c*wn/2),i(u*c,2.9,l,3,m,.35)}if(h==="pharm"){vm(n,t,e,i);continue}if(!(f||p||g)){if(h==="auto"){bm(n,t,e,i);continue}for(let u of[1]){let b=l+u*(d/2-.034);for(let y of[.4,1.26,2.92])s.b(c*14.25,y,b,8.19,.095,.09,An);for(let y of[11.2,13.3,15.32,17.31]){s.b(c*y,1.65,b,.13,3.19,.14,An),s.b(c*y,1.86,b-u*.081,.66,1.81,.11,8006952);for(let M of[1.12,2.61])s.b(c*y,M,b-u*.141,.67,.04,.036,An);for(let M of[-1,1])s.b(c*y+M*.105,1.87,b-u*.149,.07,.96,.026,Wr,Q,0,0,M*.24)}for(let y of[11.97,14.25,16.53])s.b(c*y,3.26,b-u*.29,.12,.18,.15,xn),s.b(c*y,3.1,b-u*.29,.095,.16,.1,m,Q)}s.b(-14.25,.148,l,8.46,.013,2.51,7481377,Tt);for(let u of[-1,1])s.b(-14.25,.158,l+u*1.12,8.46,.013,.052,An);for(let u=0;u<14;u++)for(let b of[-1,1])s.s(-10.51-u*.57,3.18,l+b*1.14,.1,.1,.1,16768674,Q);for(let u of[12,16.5])a(c*u,3.23,l+.87,m,1.22);o()}}s.b(-14.25,.144,2,8.47,.012,13.8,13420728,Oo),s.b(-14.25,3.41,2,8.39,.08,13.9,6515043);for(let h of[-4.706,8.7]){s.b(-14.25,1.68,h,7.9,3.08,.06,3693657);for(let c of[.29,1.41,3.07])s.b(-14.25,c,h,7.99,.06,.095,c>2?uc:Es,c>2?Q:0)}for(let h of[-10.39,-18.1])for(let c of[-2.24,6.19]){s.b(h,1.28,c,.082,2.28,4.78,3564646);let l=h<-14?.05:-.05;for(let d of[.36,1.32,2.39])s.b(h+l,d,c,.06,.046,4.78,Es);for(let d=-2;d<=2;d++)s.b(h+l,1.87,c+d*.922,.054,.85,.85,1056547,Ze),s.b(h+l,3.01,c+d*.94,.068,.048,.87,uc,Q)}for(let{kind:h,x:c,z:l,w:d,d:f}of Ps)if(h==="booth"){for(let g of[-1,1]){s.b(c,.42,l+g*1.17,d,.51,.81,xn),s.b(c,.705,l+g*1.17,d,.16,.82,fc),s.b(c,1.03,l+g*1.467,d,.73,.22,fc,0,.085*g),s.b(c,1.4,l+g*1.492,d+.01,.047,.21,As);for(let p=-3;p<=3;p++)s.b(c+p*.27,1.05,l+g*1.354,.021,.59,.023,7545887,0,.085*g)}s.c(c,.51,l,.135,.72,.135,Es),s.b(c,.893,l,d*.85,.089,.97,Es),s.b(c,.95,l,d*.84,.027,.95,As),s.c(c-.38,1.034,l,.143,.16,.143,As),s.c(c-.38,1.119,l,.117,.009,.117,Xr),s.c(c+.26,1.11,l-.245,.089,.29,.089,fc),s.c(c,2.96,l,.034,.91,.034,xn),s.s(c,2.555,l,.61,.33,.61,fc),s.c(c,2.49,l,.53,.1,.53,16770739,Q),i(c,2.41,l,1.54,Wr,.53)}else if(h==="counter"){s.b(c,.714,l,d-.105,1.14,f-.12,2389624);for(let g of[.276,.38,1.01,1.105])s.b(c,g,l,d-.05,.038,f-.08,Es);s.b(c,1.25,l,d,.132,f,As);for(let g of[-1,1])s.b(c+.17,1.49,l+g*1.27,.33,.36,.34,Es);s.b(c+.14,1.58,l,.49,.49,.57,Si),s.b(c+.39,1.68,l,.02,.123,.45,uc,Q)}else if(h==="shelf"){s.b(c,1.33,l,d,2.36,f,xn);for(let g of[.6,1.2,1.8,2.4])s.b(c,g,l+.32,d,.067,.22,Es);for(let g=0;g<25;g++){let p=.16+r()*.29;s.c(c-3.14+g*.258,1.23+p*.5,l+.31,.121,p,.121,[fc,As,4358777,An][g%4])}s.label(c,2.13,l+.332,2.8,.49,e.coffee)}for(let h of[-15.93,-12.58])a(h,3.21,2,uc,2.62);o(),s.b(14.25,.144,-3,8.47,.012,13.75,11707022,Oo),s.b(14.25,.159,-3,8.47,.015,2.84,8661540,Tt);for(let h of[-1,1]){for(let c of[1.17,1.26])s.b(14.25,.171,-3+h*c,8.46,.012,.047,An);for(let c=0;c<12;c++)s.b(10.43+c*.69,.173,-3+h*.91,.174,.014,.174,An,0,0,wn/4)}for(let h of[10.391,18.106])for(let c of[-7.32,1.32]){s.b(h,1.782,c,.082,3.28,4.86,Xr);let l=h<14?.055:-.055;for(let d of[.32,1.19,3.21])s.b(h+l,d,c,.08,.065,4.86,An);for(let d=-2;d<=2;d++)s.b(h+l,2.17,c+d*.92,.053,1.69,.8,7816753),d%2&&s.b(h+l*2.33,2.19,c+d*.92,.11,.59,.15,Wr,Q)}for(let{kind:h,x:c,z:l,w:d,d:f}of Ps)if(h==="column"){s.b(c,1.75,l,.63,3.28,.63,7760474,K);for(let g of[.36,3.16])s.b(c,g,l,d,.41,f,Xr);for(let g of[.58,.69,2.95,2.83])s.b(c,g,l,.739,.052,.739,An);for(let g of[-1,1])s.b(c+g*.316,1.762,l,.035,1.85,.056,Wr,Q)}else if(h==="desk"){s.b(c,.705,l,d-.15,1.16,f-.096,Xr);for(let g=-2;g<=2;g++)s.b(c+g*.88,.748,l,.747,.72,f-.069,8671287);for(let g of[.255,1.16])s.b(c,g,l,d-.13,.052,f-.028,An);s.b(c,1.308,l,d,.152,f,11574136,K),s.s(c-.826,1.43,l-.329,.212,.16,.212,An),s.b(c+.79,1.63,l,.724,.46,.1,Si,0,-.15),s.b(c+.79,1.45,l,.12,.2,.14,Si);for(let g=0;g<5;g++)s.b(c+r()-.62,1.397+g*.007,l+.153,.34,.007,.25,As,0,r()*.47)}else if(h==="mail"){s.b(c,1.54,l,d,2.77,f,Xr),s.label(c,2.6,l-.288,3.23,.48,e.reception,wn);for(let g=-6;g<=6;g++)for(let p=0;p<4;p++)s.b(c+g*.39,1.139+p*.31,l-.28,.354,.27,.039,2170652),r()>.47&&s.b(c+g*.39,1.09+p*.31,l-.301,.22,.105,.05,As,0,0,r()*.2),s.b(c+g*.39,1.265+p*.31,l-.305,.103,.042,.023,An)}else if(h==="sofa"){s.b(c,.46,l,d,.55,f,2242608),s.b(c,.948,l-.39,d,.74,.32,3165252);for(let g of[-1,1])s.b(c+g*1.63,.76,l,.27,.51,f,3426617);for(let g=-1;g<=1;g++)s.b(c+g,.72,l+.16,.97,.19,.76,4415829);s.c(c,2.397,-9.706,1.225,.13,1.225,An,0,wn/2),s.c(c,2.397,-9.63,1.064,.033,1.064,As,0,wn/2);for(let g=0;g<12;g++)s.b(c+.46*Math.sin(g*wn/6),2.397+.46*Math.cos(g*wn/6),-9.603,.036,.09,.02,Si,0,0,-g*wn/6);s.line([c,2.397,-9.59],[c-.29,2.68,-9.59],.04,Si),s.line([c,2.397,-9.59],[c+.18,2.46,-9.59],.05,Si)}else h==="table"&&(s.b(c,.443,l,d-.42,.57,f-.43,Xr),s.b(c,.739,l,d,.132,f,8741195),s.b(c,.826,l,.44,.064,.31,As,0,.3));for(let h of[-6.65,-2.96,.73]){s.c(14.24,3.227,h,.075,.39,.075,An);for(let[c,l]of[[3.04,1.54],[2.9,1.19],[2.76,.84]])s.c(14.24,c,h,l,.129,l,16768938,Q),s.c(14.24,c-.063,h,l+.04,.039,l+.04,An);i(14.24,2.653,h,3.19,Wr,.64)}o(),s.b(22.99,3.645,-17,9.13,.52,14,6449003,K),s.b(22.99,4.32,-10.126,9.13,.87,.26,6907753,K),s.b(22.99,4.759,-10.126,9.23,.078,.29,An),s.b(18.58,1.27,-23.94,17.67,.52,.13,2576746),s.label(21.33,2.37,-23.843,2.13,1.15,e.p1);for(let h of[12.26,15.75,19.49,23.17,26.71])s.b(h,.15,-21.22,.072,.018,5.51,12691295),h<23&&s.b(h,.151,-12.36,.072,.017,4.52,12691295);for(let h of[12.5,17.7,24.55]){s.b(h,3.234,-17,.63,.34,13.89,7632505,K);for(let c of[-21.25,-16.88,-12.65])a(h,2.93,c,Kh,2.7)}for(let h of[-20.31,-19.82,-14.54])s.b(18.86,3.011,h,16.52,.127,.14,7946548);for(let{kind:h,x:c,z:l,w:d,d:f,h:g}of Ps)if(h==="pillar"){s.b(c,1.82,l,d,3.62,f,8618108,K),s.b(c,.91,l,d+.044,1.53,f+.044,3158582);for(let p=0;p<4;p++)s.b(c,.42+p*.321,l,d+.058,.128,f+.058,13867828);s.b(c,1.776,l,d+.011,.158,f+.011,3306134);for(let p of[-1,1])s.label(c,2.27,l+p*.482,.718,.42,e.p1,p>0?0:wn)}else if(h==="island"){s.b(c,.355,l,d,.44,f,7698297,K);for(let p of[-1,1]){s.b(c,1.55,l+p*1.43,2.54,1.95,2.11,3757650);for(let m of[-1,1]){for(let x=-4;x<=4;x++)s.b(c+m*1.29,1.49,l+p*1.43+x*.189,.213,1.36,.052,5862250);s.c(c+m*.72,2.81,l+p*1.43,.19,.58,.19,Si);for(let x=0;x<4;x++)s.c(c+m*.72,2.62+x*.121,l+p*1.43,.332,.054,.332,7440262);s.c(c+m*1.67,1.76,l+p*3.29,.12,3.26,.12,Es),s.c(c+m*1.67,3.412,l+p*3.29,.117,.153,.117,16734234,Q)}for(let m of[.63,1.19,2.78])s.b(c+1.65*p,m,l,.058,.056,f-.23,xn),s.b(c,m,l+3.3*p,d-.11,.056,.058,xn);for(let m=0;m<29;m++)s.b(c+1.65*p,1.68,l-3.212+m*.23,.034,2.22,.034,xn);for(let m=0;m<15;m++)s.b(c-1.61+m*.23,1.68,l+3.3*p,.036,2.22,.036,xn);s.label(c,1.751,l+3.35*p,1.43,.764,e.live,p>0?0:wn),s.label(c+p*1.716,1.637,l,1.58,.43,e.danger,p*wn/2),i(c,3.164,l+p*1.38,3.82,4635391,.54)}}else if(h==="crate"){s.b(c,g/2+.134,l,d,g,f,7163959,K);for(let p of[-1,1])s.b(c,.923,l+p*(f/2-.096),d+.031,g,.119,11239767),s.b(c+p*(d/2-.096),.923,l,.137,g,f+.03,10449228),s.b(c,.921+.669*p,l,d+.041,.113,f+.067,9660747),s.line([c+p*(d/2+.03),.25,l-f/2+.1],[c+p*(d/2+.03),1.563,l+f/2-.1],.113,9597526,0,!0),s.label(c,1.027,l+p*(f/2+.022),d*.47,.32,e.electric,p>0?0:wn)}o();for(let h of[-1,1]){s.frame(h*27.5,0,0,-h*wn/2,()=>{let c=h<0?[[-30.5,-17.6],[-14.4,30.5]]:[[-30.5,Jt.top-Jt.half],[Jt.top+Jt.half,30.5]];s.b(0,8.856,-.43,61,11.7,.86,5589061,De);for(let[l,d]of c)s.b((l+d)/2,1.456,-.43,d-l,3.1,.86,5589061,De),s.b((l+d)/2,.59,.048,d-l,.151,.222,xn);for(let l of[3.83,4.14,10.31,14.61])s.b(0,l,.048,59,.151,.222,xn);for(let l=-5;l<=5;l++){let d=l*4.03;if(l===-4&&h===1)xm(n,t,e,i);else if(l%2===0&&!(h===-1&&l===-4)){s.b(d,1.719,.04,3.53,3.23,.103,Si),s.b(d,1.698,.105,3.2,2.97,.04,4277575);for(let f=0;f<15;f++)s.b(d,.29+f*.193,.136,3.21,.042,.032,6711653);s.b(d,3.43,.27,3.83,.119,.73,xn)}else if(l%2!==0){for(let f of[-1,1])s.c(d+f*.91,7.26,.116,.108,14.5,.108,xn);s.b(d,1.61,.127,1.39,1.657,.21,4412753),s.label(d,1.72,.24,.857,.441,e.live)}for(let f of[5.46,8.47,11.97]){s.b(d,f,.045,2.49,1.687,.203,Si),s.b(d,f,.155,2.35,1.48,.062,r()<.095?10848355:1713713,Ze);for(let g of[-.58,.009,.58])s.b(d+g,f,.199,.077,1.52,.072,xn);s.b(d,f,.201,2.39,.073,.077,xn),s.b(d,f-.841,.156,2.59,.104,.41,7432544,K)}}for(let l of[-14,-7,1,9,15])s.b(l,3.846,.691,.217,.15,1.49,Si),s.b(l,3.756,1.369,.737,.23,.479,xn),s.b(l,3.616,1.369,.635,.087,.387,h*l>0?Wr:Kh,Q),i(26.129*h,3.49,h*l,3.81,h*l>0?16753998:Kh,.69)});for(let c of h===1?[-6,6,14]:[-14,-5,7,13])for(let l of[0,.23])for(let d=0;d<9;d++){let f=g=>[h*(18.43+g*1.02),6.73+l-Math.sin(g*wn/9)*1.36,c+g*.246+l];s.line(f(d),f(d+1),.036,Si,0,!0)}for(let c=0;c<68;c++){let l=h*(18.8+r()*8.32),d=r()*35-17.42;s.b(l<xt.wall&&l>xt.lip-.3&&Math.abs(d-xt.z)<xt.half+.22?l-4.26:l,.159,d,.124+r()*.19,.016,.119+r()*.19,r()<.28?11707791:3881269,K,0,r()*wn)}for(let c of[-1,1]){if(h===1&&c===-1)continue;let l=h===1?18:c*19;s.label(h*22.81,2.52,l-c*.024,4.3,.79,e[h===1?"yard":"alley"],c===1?wn:0)}o()}}var Kn=Math.PI,Ne=1448219,Ee=4276549,Oi=9537657;var Sm=15244081,lf=16774082;function wm(n=!1){let t=n?1024:2048,e=vn(t,t),i=cn(753);n&&e.scale(.5,.5);let r={};function s(a,h,c,l,d,f,g,p,m=!0,x=!1){if(r[a]=[(h+2)/2048,1-(c+d-2)/2048,(l-4)/2048,(d-4)/2048],e.save(),e.translate(h,c),e.fillStyle=p,e.fillRect(0,0,l,d),e.beginPath(),e.rect(0,0,l,d),e.clip(),e.strokeStyle=g,e.shadowColor=g,e.shadowBlur=m?n?8:16:0,e.lineWidth=4,e.strokeRect(10,10,l-20,d-20),e.textAlign="center",e.textBaseline="middle",e.fillStyle=g,x)for(let u=0;u<f.length;u++){e.font="bold 177px sans-serif",e.fillStyle=u===2?"#ffa359":g,e.shadowColor="#ff2800",e.shadowBlur=n?16:32;for(let b=0;b<3;b++)e.fillText(f[u],l/2,(u+.53)*d/f.length,l*.76)}else e.font=(a==="diner"?"italic ":"")+"bold "+Math.round(d*.71)+"px sans-serif",e.fillText(f,l/2,d*.542,l*.92),m&&e.fillText(f,l/2,d*.542,l*.92);e.shadowBlur=0,e.fillStyle="rgba(10,5,10,.36)";for(let u=0;u<l*d/220;u++)e.fillRect(i()*l,i()*d,i()*6,1+i()*4);e.restore()}s("hotel",0,0,208,1024,"HOTEL","#ffecd2","#8c251d",!0,!0),s("diner",220,0,925,220,"NIGHT OWL","#bafff4","#10454b"),s("laurel",220,230,1220,166,"L A U R E L    H O T E L","#ffe2a6","#6f3020"),s("pharm",220,410,1e3,164,"PHARMACY","#bbcbc3","#233231",!1),s("shop",220,580,1030,190,"EAST END AUTO","#d6a077","#382a24",!1),s("danger",220,780,752,165,"KEEP  OUT","#e7d7bd","#7d3225",!1),s("st",0,1040,718,182,"MERCER  ST","#bcdaca","#0f4844",!1),s("electric",0,1240,940,208,"\u26A1  M I L L H A V E N","#b5c4c3","#2c434b",!1),s("plate",0,1460,410,170,"NJ \u2022 973","#332d1b","#c5b781",!1),s("garage",0,1640,1050,190,"P A R K I N G   \u2192","#9cd7ee","#202e43"),s("warning",1080,1060,756,285,"QUARANTINE","#181b19","#e2af53",!1),s("cafe",1080,1370,686,184,"D I N E R","#ffb99b","#7b231c"),s("theater",1080,1570,840,224,"R I A L T O","#f2bd7f","#663026"),s("stop",1510,0,456,456,"STOP","#ebddd1","#99251f",!1),s("yard",1290,465,730,136,"UTILITY   YARD","#e7c486","#283232",!1),s("alley",1290,620,730,136,"SERVICE   ALLEY","#bbd2d9","#192a31",!1),s("coffee",1290,776,730,160,"C O F F E E   \u2022   24 HR","#ffd198","#6e2625"),s("reception",0,1850,890,175,"R E C E P T I O N","#f6cb85","#472a1f",!1),s("exit",905,1850,465,175,"EXIT","#e6ffec","#13645b"),s("p1",1380,1850,310,175,"P1","#e6ecf0","#144664",!1),s("live",1705,1850,327,175,"\u26A1  04","#222123","#dca745",!1),s("power",428,1462,635,161,"\u26A1  ELECTRIC","#fff3cc","#0f3c44",!1),s("dispatch",225,952,673,78,"D I S P A T C H","#ffce71","#352915"),s("stockroom",915,952,735,78,"S T O C K R O O M","#94fbe2","#183c38"),s("unit",748,1040,284,170,"04","#fbca51","#183035",!1),s("prescriptions",1161,0,318,100,"Rx  PICKUP","#cffff1","#10473f",!1),s("firstAid",1161,110,318,100,"FIRST AID","#eaffee","#216053",!1),s("stairs",1660,951,382,78,"STAIRS  /  02","#ffe0a5","#513116",!1),s("floorTwo",1258,245,232,201,"02","#ffcf7c","#233334",!1),s("supply",1778,1370,260,93,"SUPPLY","#dcffeb","#1e453f",!1),s("parts",1860,1060,178,76,"PARTS","#ffe898","#482611",!1),s("bay",1860,1142,178,76,"LIFT 01","#b9ebff","#153653",!1),s("oil",1860,1226,178,76,"OIL","#ecdfa5","#842b20",!1),s("service",977,788,298,119,"SERVICE","#f1d6a2","#73281a",!1);let o=new Qe(e.canvas);return o.anisotropy=n?1:4,{map:o,uv:r}}async function Tm(n,t,e,i){let r=cn(72),s=[],o=(p,m,x,u,b,y=.6)=>s.push({x:p,y:m,z:x,size:u,color:b,strength:y}),a=new Ht,h=()=>{n.add(a.mesh(t)),a=new Ht},c=new Ht;c.b(0,-.031,-4,27,.06,85,4540496,Kp);let l=c.mesh(t);n.add(l);function d(p,m,x,u){let b=p;for(let y=1;y<=12;y++){let M=y/12,v=[p[0]+M*(m[0]-p[0]),p[1]+M*(m[1]-p[1])-x*M*(1-M)*4,p[2]+M*(m[2]-p[2])];a.line(b,v,u,1381660,0,!0),b=v}}for(let p of[-1,1]){for(let m=-19;m<15;m++)if(a.b(8.46*p,.014,m*2,3.87,.253,1.979,7827818,K),a.b(6.51*p,.036,m*2,.24,.27,1.988,9736330,K),m%4===0){a.b(6.15*p,.006,m*2,.43,.02,.79,Ne);for(let x=-4;x<=4;x++)a.b(6.15*p,.022,m*2+x*.08,.42,.016,.034,Oi)}for(let m=0;m<270;m++){let x=(r()**.42*8.5+1)*p,u=r()*54-31,b=Math.abs(x)>6.41?.164:.018;if(m%4===0)a.b(x,b,u,.12+r()*.19,.008,.23,r()>.35?11249306:7297098,K,0,r()*6);else{let y=.026+r()**4*.19;a.r(x,b,u,y*1.8,y,y*1.25,r()>.4?6710886:3682092,K,0,r()*6,r())}}for(let m of[-28,-12,10,19])if(!Rs.some(x=>x.side===p&&Math.abs(m+.75-x.z)<x.size/2+1.5))for(let x=0;x<6;x++){let u=p*(8.45+r()),b=m+1.55*r(),y=.45+r()*.46;a.r(u,.13+y/2,b,.62,y,.68,2500911,0,.1,r()*4,.12),a.c(u,.19+y,b,.18,.14,.18,1776672)}}for(let[p,m]of[[1,7],[-3,-16],[3,-28]]){a.c(p,.002,m,.95,.022,.95,Ee),a.ring(p,.012,m,.86,.86,.089,Ne,0,Kn/2);for(let x=-3;x<=3;x++)a.b(p+x*.086,.018,m,.03,.01,.54,Ne)}h(),await i("Raising the storefronts",55);function f(p,m,x,u,b,y,M){let v=x*3.28+4.6;if(p==="theater"){a.b(0,(v+11.18)/2,-4.08,m,v-11.18,8.16,u,De);return}let E=p==="hotel"?9732461:7170661,_=y?3.45:0,T=b&&p==="pharm";if(T){let D=Rt+.15+2.8;a.b(0,(v+D)/2,-4.08,m,v-D,8.16,u,De)}else M?(a.b(0,(v+4.72)/2,-4.08,m,v-4.72,8.16,u,De),p==="shop"&&a.b(0,4.07,-.154,m,1.3,.27,u,De)):b?lm(a,e,v,_,u):a.b(0,(v+_)/2,-4.08,m,v-_,8.16,u,De);a.b(0,y?3.59:2,.05,m,y?.84:4.01,.21,Ee,K);for(let D of[3.97,4.25,v-.68,v-.24,v])b&&D===4.25||(a.b(0,D,.13,m+.05,.18,.53,E,K),a.b(0,D-.135,.22,m+.07,.07,.48,Ne));let S=Math.max(2,Math.round(m/2.76)),w=m/S;for(let D=0;D<S;D++){let U=(D+.5)*w-m/2;if(!T&&(!y||Math.abs(U)-w/2>=y/2-.05)){a.b(U-w/2,2,.25,.34,4.08,.58,E,K),a.b(U,1.74,.175,w-.38,2.84,.094,1053981,Ze);for(let H=-1;H<=1;H++)a.b(U+H*(w-.45)/2,1.72,.239,.065,2.91,.08,Oi);if(a.b(U,2.61,.245,w-.41,.1,.08,Ee),p==="garage"||p==="shop"){a.b(U,1.73,.3,w-.31,2.93,.11,4407878);for(let H=0;H<14;H++)a.b(U,.41+H*.198,.37,w-.34,.047,.044,7630967)}else if(r()>.27)for(let H=0;H<3;H++)a.b(U,.73+.61*H,.31+H*.025,w-.1,.22,.072,H===0?7819834:5849908,K,0,0,(r()-.5)*.44)}for(let H=0;H<x;H++){if(b&&H===0&&Math.abs(U)<1.3)continue;let B=5.86+H*3.28,tt=r()<.09;a.b(U,B,.065,1.68,2.41,.17,Ne),a.b(U,B,.173,1.39,2.12,.065,tt?11961688:1054500,tt?Q:Ze);for(let W of[-1,1])a.b(U+.79*W,B,.174,.12,2.27,.19,E,K),a.b(U,B+W*1.173,.21,1.88,.145,.42,E,K);if(a.b(U,B+.11,.23,1.51,.079,.102,Ee),a.b(U,B,.23,.055,2.27,.08,Ee),r()<.19&&H>0&&!b&&Math.abs(U)>3.3){a.b(U,B-.83,.47,1.02,.59,.69,8617589);for(let W=-2;W<=2;W++)a.b(U,B-.83+W*.084,.821,.89,.027,.015,Ee)}}D%2===0&&a.b(U,v+.68,-1.5,1.9,1.26,1.5,Ee)}let C=Ls-yn,I=Rt+.15;a.b(0,I-.051,C/2,m,.102,C,5263705,K);for(let D of[-6.89,-3.44,0,3.44,6.89])a.b(D,I+.012,C/2,.052,.029,C,Oi);if(a.b(0,I+.008,C-.057,m,.023,.096,14791793),p==="hotel"||p==="theater"){a.b(0,3.56,1.49,m-.58,.88,2.75,5841956);for(let D of[3.08,3.23,3.95,4.08])a.b(0,D,1.59,m-.44,.058,2.74,16749384,Q);a.label(0,3.605,2.88,m*.62,.64,e[p==="hotel"?"laurel":"theater"]);for(let D=0;D<30;D++)a.s((D-14.5)*(m-.64)/30,3.13,2.89,.08,.08,.08,lf,Q);if(p==="hotel"){for(let D of[7.7,12.79])a.b(0,D,1.25,.3,.17,2.42,Ee);a.b(0,10.45,2.27,.48,6.58,1.47,10429718);for(let D of[-1,1])a.label(D*.247,10.45,2.27,1.38,6.39,e.hotel,D*Kn/2),a.b(D*.23,10.45,3,.054,6.45,.054,16738116,Q);a.b(0,10.45,3,.092,6.41,.052,16729381,Q)}}else{for(let U=0;U<22;U++){let H=(U+.5-11)*m/22,B=U%3===0?10326660:p==="diner"?2114634:3291461;a.b(H,3.534,1.413,m/22,1.115,2.674,B),a.b(H,3.137,2.763,m/22,.316,.147,B)}if(a.b(0,3.67,2.768,m-.41,.793,.105,2106412),b&&p==="pharm")for(let U of[-1,1])a.b(U*5.58,3.66,2.839,.53,.15,.072,7929816,Q),a.b(U*5.58,3.66,2.837,.15,.53,.068,7929816,Q);if(a.label(0,3.656,2.836,Math.min(m-.6,p==="diner"?5.6:7.9),.706,e[p]),p==="diner"){for(let U of[3.21,4.09])a.b(0,U,2.837,m-.28,.049,.061,5373951,Q);a.b(-4.95,7.96,1.53,.28,.95,2.8,Ne);for(let U of[-1,1])a.label(-4.95+U*.15,7.96,1.53,2.75,.83,e.cafe,U*Kn/2)}}a.c(m/2-.46,v/2,.32,.128,v,.128,Ne);for(let D=0;D<5;D++)a.b(m/2-.46,D*3.19+.64,.32,.187,.12,.187,Ee)}for(let p of[-1,1]){let m=p>0?["shop","garage","hotel","pharm","electric"]:["pharm","theater","diner","shop","garage"],x=[6637378,6448235,8411467,7628901,5457992];for(let u=0;u<5;u++){let b=-32+u*14+(p>0?1:6);a.frame(p*10.35,0,b,-p*Kn/2,()=>f(m[u],14,[6,4,6,4,6][u],x[u],p===-1&&b===2||p===1&&b===11,Rs.find(y=>y.side===p&&y.z===b)?.size??0,p===-1&&b>=16)),h()}}cm(n,t),o(-13.62,6.19,2,3.4,16759648,.56),o(13.62,6.19,11,3.4,7929803,.44),await i("Placing vehicles",64);for(let p of[-1,1]){for(let x=-3;x<=3;x++){let u=x*9,b=p*(39+r()*12),y=12+r()*27;a.b(u,y/2,b,9,y,9,4275776,De);for(let M=0;M<Math.floor(y/3.5);M++)for(let v=-1;v<=1;v++){let E=r()<.09;a.b(u+v*2.5,M*3.5+1.5,b-4.52*p,1.53,2.25,.12,E?13080418:Ne,E?Q:Ze)}a.b(u,y+.8,b,4,1.6,4,Ee),a.c(u-2,y+2,b,.13,6,.13,Ne)}let m=p<0?-31.2:22.2;a.frame(0,0,m,p<0?0:Kn,()=>{let x=p>0?10.15:10.5;for(let u=-3;u<=3;u++){let b=Math.max(-x,u*3-1.5),y=Math.min(x,u*3+1.5);a.b((b+y)/2,.59,0,y-b-.02,1.18,.65,7762282,K),a.b((b+y)/2,1.15,0,y-b,.18,.76,12558425),a.c(u*3,1.69,0,.09,3.5,.09,Ne);for(let M=0;M<12;M++)for(let v of[-1,1]){let E=u*3+v*(M*.25-1.5),_=Math.max(0,-x-E*v),T=Math.min(1.5,x-E*v);_<T&&a.line([E+v*_,1.23+_*2.05/1.5,0],[E+v*T,1.23+T*2.05/1.5,0],.018,Ee,0,!0)}}a.b(0,3.28,0,2*x,.054,.054,Ee),a.label(0,1.92,.13,3.5,1.1,e.warning);for(let u of[-6,6])a.label(u,.68,.34,2.36,.5,e.danger),a.c(u,3.5,0,.2,.32,.2,16723474,Q),o(u,3.5,m,1.9,16720905)})}h();for(let[p,[m,x]]of Ns.entries()){let u=Math.sign(m),b=m-u*1.02;a.c(m,3.5,x,.22,7,.22,5062711),a.c(m,.62,x,.38,1.3,.38,Ee),a.b(m,6.78,x,2.25,.14,.18,4668210);for(let y of[-.9,.05,.87])if(a.c(m+y,6.94,x,.1,.33,.1,Ne),p+2<Ns.length){let[M,v]=Ns[p+2];d([m+y,7,x],[M+y,7,v],.9+y*.22,.033)}p%2===0&&(d([m,6.5,x],[-m,6.65,x-7],1.28,.038),d([m,6.58,x],[-m,6.71,x-7],1.54,.018)),a.line([m,5.08,x],[b,5.96,x],.079,Ee),a.b(b,5.97,x,.75,.17,.48,Ee),a.b(b,5.846,x,.63,.084,.39,p===0||p===5?13627647:lf,Q),o(b,5.74,x,4.8,p===0||p===5?9293567:16757583,.74),o(b,5.79,x,1.6,16769442,.99),p%2&&(a.b(m,3.3,x,1.55,.42,.12,Ee),a.label(m,3.3,x+.063,1.48,.39,e.st),a.b(m,2.26,x,.78,.78,.13,Ne),a.label(m,2.26,x+.067,.75,.75,e.stop)),a.b(m,1.3,x,.25,.31,.25,Sm)}for(let p of[5.6,7.9,10.2])o(7.6,p,-2.56,5,16722702,.4);o(8,3.1,-3,8,16734742,.41),o(-8.7,3.32,2,7,1697528,.44),h();function g(p){a.b(0,.5,0,2.36-.25,.32,5.5,Ne),a.b(0,(1.33+.49)/2,0,2.36,1.33-.49,5.5,p),a.b(0,1.33,2.75-.73,2.36-.12,.132,1.35,p,0,.064),a.b(0,1.33+.41,.06,2.36-.15,.91,1.84,p),a.b(0,1.33+.454,1.03,2.36-.37,.773,.094,2307397,Ze,-.34),a.b(0,1.33+.46,1.11,.04,.782,.058,Ne,0,-.34),a.b(0,1.33+.895,.087,2.36+.025,.136,1.95,p),a.b(0,1.33+.865,1.098,2.36-.12,.063,.224,Ne,0,.12);for(let y of[-1,1])a.b(y*1.14,1.071,.02,.068,.094,2.78,Oi),a.b(y*1.191,1.798,-1.25,.041,1.45,.035,Ee),a.b(y*1.195,2.41,-1.86,.048,.039,1.629,Oi),a.b(y*1.198,1.28,-1.86,.054,.094,1.627,Ee),a.b(y*.987,1.363,1.385,.079,.061,.42,Ee);a.b(0,1.33+.44,-.9,2.36-.39,.684,.07,Ne,Ze,.19);for(let y of[-1,1]){a.line([y*(2.36/2-.101),1.33+.11,1.22],[y*(2.36/2-.101),1.33+.89,.876],.109,p,0,!0),a.b(y*(2.36/2-.057),1.33+.48,.035,.038,.683,1.61,1319986,Ze),a.b(y*(2.36/2-.024),1.33+.48,.033,.08,.772,.082,p),a.b(y*(2.36/2+.01),1.33-.08,.19,.052,.043,.29,Oi),a.b(y*(2.36/2+.053),1.33+.18,.9,.42,.06,.06,Ne),a.b(y*(2.36/2+.22),1.33+.28,.89,.18,.24,.135,Ee),a.b(y*(2.36/2-.28),1.33-.23,2.75+.05,.4,.29,.088,Ne),a.b(y*(2.36/2-.24),1.33-.24,-2.75-.037,.36,.2,.08,11217174,Q),a.b(y*.26,1.33+.16,1.184,.63,.035,.045,Ne,0,0,0,.22),a.c(y*.88,1.33-.22,2.75+.102,.3,.107,.3,lf,Q,Kn/2),a.ring(y*.88,1.33-.22,2.75+.166,.36,.36,.25,Oi),a.b(y*.88,1.33-.47,2.75+.075,.26,.09,.056,16748822,Q);for(let M of[-1,1]){let v=M*1.8399999999999999,E=(2.36/2-.104)*y,_=.494;a.b(E,_*1.8,v,.51,.24,_*2.37,p),a.c(E,_,v,_*2,.39,_*2,1053721,0,0,0,Kn/2),a.c(E+.201*y,_,v,_*1.21,.026,_*1.21,Ee,0,0,0,Kn/2),a.ring(E+.22*y,_,v,_*1.22,_*1.22,.44,Oi,0,0,Kn/2);for(let T=0;T<6;T++)a.b(E+.24*y,_+Math.cos(T*Kn/3)*_*.34,v+Math.sin(T*Kn/3)*_*.34,.035,.054,.054,Ne)}}{a.b(0,1.68,-1.85,2.36,1.84,1.76,p),a.b(0,2.58,-1.85,2.36+.04,.09,1.89,Oi);for(let y of[-1,1])a.label(y*(2.36/2+.012),1.87,-1.85,1.69,.385,e.electric,y*Kn/2),a.b(y*.87,1.66,-2.75-.038,.049,1.59,.061,Oi);a.b(0,2.398,.12,1.42,.152,.28,Ne);for(let y=-2;y<=2;y++)a.b(y*.28,2.412,.23,.24,.12,.1,13458199)}a.b(0,1.33-.237,2.75+.04,1.23,.456,.12,Ne);for(let y=-2;y<=2;y++)a.b(0,1.33-.24+y*.077,2.75+.11,1.18,.026,.032,Oi);a.b(0,.47,2.75+.075,2.36+.072,.163,.23,Ee),a.b(0,.48,-2.75-.06,2.36+.045,.14,.18,Ee),a.label(0,.47,2.75+.196,.45,.174,e.plate),a.label(0,.68,-2.75-.08,.45,.174,e.plate,Kn);{for(let y of[-.59,.59])a.b(y,.89,2.75+.25,.067,.86,.109,Ee);a.b(0,1.28,2.75+.249,1.24,.067,.073,Ee),a.b(0,.66,2.75+.249,1.24,.067,.073,Ee)}}for(let{x:p,z:m,w:x,kind:u}of Us){if(u==="divider"){a.b(p,.28,m,x,.56,.66,9209726,K),a.b(p,.66,m,x,.399,.38,8552310,K);for(let b of[-1,1]){a.b(p,.687,m+b*.197,x,.26,.04,Ne);for(let y=0;y<Math.floor(x/.38);y++)a.b(p-x/2+.21+y*.38,.687,m+b*.226,.169,.287,.021,Sm,0,0,0,.49)}}else if(u==="bin"){a.b(p,.72,m,1.61,1.38,3.24,2510923),a.b(p,1.46,m,1.71,.16,3.37,Ne);for(let b=-3;b<=3;b++)a.b(p,.76,m+b*.46,1.69,1.27,.057,4088920)}else{let b=u==="truck",y=u==="wreck",M=y?4471605:p>23?6255223:p>18?6567479:p>9?5398620:p>0?5466487:6960176;if(a.frame(p,Math.abs(p)>6.4?.14:0,m,b?0:y?-.056:Kn+(Math.abs(p)<6?.065:.016),()=>{b?(g(p>0?14276797:5857362),p>0&&hm(a,e)):Ho(a,M,y,e.plate)}),b&&p>0)for(let v of[-1,1])o(p+v*.89,2.43,m+.79,1.68,16754232,.67);if(b)for(let v of[-1,1])o(p+.88*v,1.11,m+3.01,3.3,16760675,.77),o(p+.88*v,1.11,m+3.03,1.4,16773044,.95)}h()}return await i("Opening the side streets",68),Mm(n,t,e,o),sm(n,t,o),{glows:s,floor:l,syncCellar:nm(n,t,o),syncFreight:mm(n,t,o),syncRecord:gm(n,t,o),syncItems:um(n,t,e)}}function Em(n,t,e,i=!1){let r=cn(451),s={value:0},o={value:1},a=[],h=[];function c(g,p,m,x,u,b,y,M){(g===2||g===4?h:a).push([p,m,x,u,b,(y>>16)/255,(y>>8&255)/255,(y&255)/255,M,g,r(),r()])}for(let{x:g,y:p,z:m,size:x,color:u,strength:b}of e)c(0,g,p,m,x,x,u,b),b>.72&&c(0,g,p,m,x*1.4,x*.097,u,b*.5);for(let{x:g,z:p,kind:m}of Us)if(m==="wreck"){for(let x=0;x<(i?48:85);x++){let u=.38+r()*1.42;c(1,g+r()*1.63-.815,1.02,p+1.61+(r()-.5)*1.29,u,u*(1.2+r()),16736263,.88)}for(let x=0;x<(i?18:32);x++)c(2,g+r()-.5,2.02,p+1.62,2+r()*2,3.5+r()*2,2762540,.43);for(let x=0;x<(i?44:88);x++)c(3,g+r()*2-1,1,p+1.65,.024,.11,16757290,.98);c(0,g,2,p+2.49,9,9,16731402,.65),c(0,g,1.55,p+2.49,4,4,16736267,.8)}for(let g=0;g<(i?16:28);g++)c(4,r()*18-9,.39+r()*1.7,r()*55-31,6+r()*8,1+r()*3,10005181,.19);for(let g of[h,a]){let p=new Xa,m=new ri(1,1);p.index=m.index,p.attributes=m.attributes;let x=new qa(new Float32Array(g.flat()),12,1);p.setAttribute("origin",new Js(x,3,0)),p.setAttribute("size",new Js(x,2,3)),p.setAttribute("tint",new Js(x,4,5)),p.setAttribute("param",new Js(x,3,9)),p.instanceCount=g.length;let u=new ye({transparent:!0,depthWrite:!1,blending:g===a?Ur:bs,uniforms:{t:s,noiseMap:{value:t}},vertexShader:`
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
      }`}),b=new hn(p,u);b.frustumCulled=!1,b.renderOrder=g===a?4:3,n.add(b)}let l=[];for(let g=0;g<(i?1100:2600);g++){let p=r()*32-16,m=r()*17,x=r()*32-16;l.push(p,m,x,p,m,x)}let d=new Ve;d.setAttribute("position",new ee(l,3));let f=new Ir(d,new ye({transparent:!0,depthWrite:!1,uniforms:{t:s,amount:o},vertexShader:`uniform float t,amount;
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
    }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.7,.82,.96,a);}"}));return f.frustumCulled=!1,f.renderOrder=7,n.add(f),{clock:s,rain:f,rainOn:o}}var Jh=class{constructor(t,e,i){J(this,"renderer");J(this,"world",new Pr);J(this,"camera",new ln(63,1,.045,150));J(this,"mirrorCam",new ln);J(this,"target",new gi(512,288,{depthBuffer:!0}));J(this,"material");J(this,"street");J(this,"fx");J(this,"quality",1);J(this,"w",1);J(this,"h",1);J(this,"compact");this.compact=i,this.quality=i?0:1,this.renderer=new Sh({canvas:t,context:e,antialias:!i,alpha:!1}),this.renderer.autoClear=!1,this.renderer.debug.onShaderError=()=>{Ri.fail("Graphics setup failed","The browser couldn\u2019t draw the scene. Retry with low graphics or open the private link in Safari.")},this.resize()}async prepare(){await Wi("Painting street signs",26);let t=wm(this.compact);await Wi("Creating road textures",37);let e=Jp(this.compact?256:512);this.material=$p(t.map,e,this.target.texture),this.world.add(jp(e)),await Wi("Building Mercer Street",47),this.street=await Tm(this.world,this.material,t.uv,Wi),await Wi("Adding weather",71),this.fx=Em(this.world,e,this.street.glows,this.compact),this.resize()}resize(){let t=this.w=Math.max(1,window.innerWidth),e=this.h=Math.max(1,window.innerHeight),i=Math.min((this.compact?[.86,1,1.35]:[.65,1,1.5])[this.quality],devicePixelRatio,this.compact?[860,1120,1360][this.quality]/Math.max(t,e):[480,900,1260][this.quality]/e,2300/t);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(Math.round(t*i),Math.round(e*i),!1),this.quality>0&&this.target.setSize(Math.max(1,Math.round(t*i*.46)),Math.max(1,Math.round(e*i*.46)))}view(t,e,i,r,s,o,a){let h=this.camera;h.position.set(t,e,i),h.rotation.set(s,-r,o,"YXZ"),h.fov!==a&&(h.fov=a,h.updateProjectionMatrix())}draw(t,e){let{renderer:i,camera:r,mirrorCam:s,material:o}=this;this.fx.clock.value=o.uniforms.t.value=t;let a=r.position.y<-.36;this.fx.rain.visible=e&&!a,o.uniforms.wet.value=+e,o.uniforms.reflectOn.value=+(this.quality>0&&!a),this.quality>0&&!a&&(s.copy(r),s.position.y=-r.position.y,s.rotation.x=-r.rotation.x,s.rotation.z=-r.rotation.z,this.street.floor.visible=!1,o.uniforms.mirror.value=null,this.fx.rain.visible=!1,i.setRenderTarget(this.target),i.clear(),i.render(this.world,s),this.street.floor.visible=!0,this.fx.rain.visible=e,o.uniforms.mirror.value=this.target.texture,i.setRenderTarget(null)),i.clear(),i.render(this.world,r)}};var $h=class{constructor(){J(this,"ctx");J(this,"master");J(this,"bed");J(this,"drops");J(this,"buffer");J(this,"muted",!1);J(this,"volume",.65)}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.state!=="closed"&&this.ctx.resume().catch(()=>{});return}try{let t=this.ctx=new AudioContext,e=t.createDynamicsCompressor();e.threshold.value=-12,e.ratio.value=5,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(e).connect(t.destination),this.bed=t.createGain(),this.bed.gain.value=0,this.bed.connect(this.master);let i=this.buffer=t.createBuffer(1,t.sampleRate*3,t.sampleRate),r=i.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1;for(let s of[49,49.26,73.42,98.12,146.83]){let o=t.createOscillator(),a=t.createGain();o.frequency.value=s,a.gain.value=s>90?.013:.036,o.connect(a).connect(this.bed),o.start()}for(let s of[310,2800]){let o=t.createBufferSource(),a=t.createBiquadFilter(),h=t.createGain();o.buffer=i,o.loop=!0,a.type="bandpass",a.frequency.value=s,a.Q.value=.43,h.gain.value=s>1e3?.048:.11,s>1e3&&(this.drops=h),o.connect(a).connect(h).connect(this.bed),o.start()}}catch{this.ctx=void 0}}levels(t,e,i=!1){if(!this.ctx||!this.master||!this.bed||!this.drops)return;let r=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.volume,r,.03),this.bed.gain.setTargetAtTime(t?1:0,r,.13),this.drops.gain.setTargetAtTime(e?i?.011:.048:0,r,.17)}note(t,e,i,r,s="sine",o=0,a=0){let h=this.ctx;if(!h||!this.master||this.muted)return;let c=h.currentTime+o,l=h.createGain(),d=h.createStereoPanner();if(d.pan.value=Math.max(-1,Math.min(1,a)),l.connect(d).connect(this.master),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(r,c+.008),l.gain.exponentialRampToValueAtTime(1e-4,c+i),s==="noise"){let f=h.createBufferSource(),g=h.createBiquadFilter();f.buffer=this.buffer,g.type="bandpass",g.frequency.setValueAtTime(t,c),g.frequency.exponentialRampToValueAtTime(e,c+i),f.connect(g).connect(l),f.start(c,Math.random()),f.stop(c+i+.01)}else{let f=h.createOscillator();f.type=s,f.frequency.setValueAtTime(t,c),f.frequency.exponentialRampToValueAtTime(e,c+i),f.connect(l),f.start(c),f.stop(c+i+.01)}}click(){this.note(810,490,.068,.064,"triangle")}play(t,e){let i=e.p,r=t.x-i.x,s=t.z-i.z,o=Math.hypot(r,s),a=(r*Math.cos(i.yaw)+s*Math.sin(i.yaw))/(o+.01);switch(t.kind){case"swing":this.note(350,1840,.2,.21,"noise",.018,-.19),this.note(620,145,.17,.24,"noise",.064,.15);break;case"strike":case"finish":this.note(158,37,.21,.57,"sine",0,a),this.note(1500,185,.145,.59,"noise",0,a),this.note(454,122,.122,.25,"triangle",.014,a),t.kind==="finish"&&this.note(240,44,.37,.17,"triangle",.024,a);break;case"rung":this.note(317,173,.119,.14,"triangle"),this.note(1385,511,.081,.115,"noise");break;case"key":for(let h=0;h<3;h++)this.note(520*2**(h/3),530*2**(h/3),.26,.136,"sine",h*.075);break;case"motor":this.note(110,46,.59,.28,"triangle"),this.note(840,145,.55,.21,"noise"),this.note(46,72,2.12,.29,"triangle",.53),this.note(190,92,2.18,.12,"noise",.52),this.note(95,43,.31,.24,"sine",2.61);break;case"unlock":this.note(147,61,.3,.32,"triangle"),this.note(360,2110,.5,.235,"noise"),this.note(650,1200,.23,.145,"sine",.32);break;case"climb":this.note(840,212,.21,.18,"noise",0,-.24),this.note(590,78,.21,.24,"noise",.087,.31);break;case"scramble":this.note(119,71,.47,.13,"sawtooth",0,a),this.note(360,114,.38,.2,"noise",.06,a);break;case"land":this.note(137,42,.19,.21),this.note(993,198,.15,.23,"noise"),(e.standing()?.host.kind==="car"||e.standing()?.host.kind==="truck")&&this.note(214,129,.31,.09,"triangle");break;case"shot":this.note(182,37,.25,.4),this.note(2160,140,.21,.54,"noise"),this.note(1180,112,.144,.13,"triangle"),this.note(610,62,.46,.12,"noise",.077,-.42);break;case"hit":case"kill":this.note(520,66,.18,.45,"noise",.02,a),this.note(1720,1040,.1,.075,"triangle",.021),t.kind==="kill"&&this.note(360,56,.41,.19,"triangle",.02);break;case"hurt":this.note(220,35,.54,.41,"triangle"),this.note(1320,120,.42,.49,"noise",0,a);break;case"growl":{let h=.29/(1+o*.055);this.note(253,56,.85,h*2.6,"noise",0,a),this.note(91+Math.random()*46,44,.74,h*.41,"sawtooth",.02,a),this.note(288,59,.61,h*.67,"triangle",.07,a);break}case"step":this.note(150,44,.16,.14),this.note(1270,108,.22,.23,"noise");break;case"wave":this.note(147,130,1.05,.107,"sawtooth"),this.note(138,122,1.06,.13,"triangle",.018);break;case"reload":this.note(1980,170,.27,.25,"noise"),this.note(134,834,1.3,.091,"triangle");break;case"ready":this.note(2080,620,.14,.29,"noise"),this.note(960,975,.21,.084);break;case"clear":for(let[h,c]of[196,293.66,392,466.16].entries())this.note(c,c,1.1,.13,"triangle",h*.13);break}}};var ai=n=>document.getElementById(n),jh=class{constructor(t,e){J(this,"keys",new Set);J(this,"clicks",new Set);J(this,"touch",fa);J(this,"stickX",0);J(this,"stickY",0);J(this,"jump",!1);J(this,"reload",!1);J(this,"single",!1);J(this,"melee",!1);J(this,"duck",!1);J(this,"aim",!1);J(this,"locked",!1);J(this,"firstMotion",!1);J(this,"hooks");J(this,"canvas");this.canvas=t,this.hooks=e,document.body.classList.toggle("touch",this.touch);let{active:i,pause:r,summon:s}=e;document.addEventListener("contextmenu",b=>{i()&&b.preventDefault()}),window.addEventListener("blur",()=>{i()&&r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&i()&&r()}),document.addEventListener("pointerlockchange",()=>{let b=this.locked;this.locked=document.pointerLockElement===t,this.firstMotion=this.locked,this.locked&&!i()&&document.exitPointerLock(),b&&!this.locked&&i()&&r()}),window.addEventListener("keydown",b=>{!i()||b.ctrlKey||b.altKey||b.metaKey||(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(b.code)&&b.preventDefault(),this.keys.add(b.code),!b.repeat&&((b.code==="Escape"||b.code==="KeyP")&&r(),b.code==="KeyF"&&s(),b.code==="Space"&&(this.jump=!0),b.code==="KeyR"&&(this.reload=!0),b.code==="KeyX"&&(this.single=!0),(b.code==="KeyV"||b.code==="KeyE")&&(this.melee=!0)))}),window.addEventListener("keyup",b=>this.keys.delete(b.code)),document.addEventListener("mousemove",b=>{!i()||!this.locked||!b.movementX&&!b.movementY||this.firstMotion&&(this.firstMotion=!1,Math.hypot(b.movementX,b.movementY)>48)||this.look(b.movementX,b.movementY)});let o=new Map;function a(b,y){o.set(b.pointerId,{x:b.clientX,y:b.clientY,start:performance.now(),moved:0}),y.setPointerCapture(b.pointerId)}let h=b=>{if(!i()||this.locked)return;let y=o.get(b.pointerId);if(!y)return;let M=b.clientX-y.x,v=b.clientY-y.y;y.moved+=Math.hypot(M,v),y.x=b.clientX,y.y=b.clientY,this.look(M,v,b.pointerType!=="mouse")};t.addEventListener("pointerdown",b=>{i()&&(b.preventDefault(),b.pointerType==="mouse"&&(b.button===2&&this.clicks.add(2),b.button===1&&(this.melee=!0,this.clicks.add(1)),b.button===0&&this.locked&&(this.clicks.add(0),this.single=!0)),this.locked||a(b,t))}),t.addEventListener("pointermove",h),t.addEventListener("pointerup",b=>{let y=o.get(b.pointerId);i()&&!this.locked&&b.button===0&&y&&y.moved<6&&performance.now()-y.start<500&&(this.single=!0)}),document.addEventListener("mousedown",b=>{this.locked&&i()&&(this.clicks.add(b.button),b.button===0&&(this.single=!0),b.button===1&&(this.melee=!0))}),document.addEventListener("mouseup",b=>this.clicks.delete(b.button));let c=ai("stick"),l=c.querySelector("i"),d=-1,f=-1,g=-1,p=b=>{if(b.pointerId!==d||!i())return;let y=c.getBoundingClientRect(),M=y.width*.38,v=(b.clientX-y.x-y.width*.5)/M,E=(b.clientY-y.y-y.height*.5)/M,_=Math.max(1,Math.hypot(v,E));this.stickX=v/_,this.stickY=E/_,l.style.transform="translate("+this.stickX*M+"px,"+this.stickY*M+"px)"};c.onpointerdown=b=>{i()&&(d=b.pointerId,a(b,c),p(b))},c.onpointermove=p;let m=ai("fire");m.onpointerdown=b=>{i()&&(f=b.pointerId,a(b,m),this.clicks.add(5),this.single=!0)},m.onpointermove=h;let x=ai("meleeBtn");x.onpointerdown=b=>{i()&&(g=b.pointerId,a(b,x),this.melee=!0,this.clicks.add(6))},x.onpointermove=h;let u=b=>{b.pointerId===g&&(this.clicks.delete(6),g=-1),o.delete(b.pointerId),b.pointerType==="mouse"&&this.clicks.delete(b.button),b.pointerId===d&&(this.stickX=this.stickY=0,l.style.transform="",d=-1),b.pointerId===f&&(this.clicks.delete(5),f=-1)};x.addEventListener("lostpointercapture",u),window.addEventListener("pointercancel",u),window.addEventListener("pointerup",u),ai("jumpBtn").onpointerdown=()=>{this.jump=!0,this.duck=!1,ai("duckBtn").classList.remove("active")},ai("reloadBtn").onpointerdown=()=>this.reload=!0,ai("aimBtn").onpointerdown=()=>ai("aimBtn").classList.toggle("active",this.aim=!this.aim),ai("duckBtn").onpointerdown=()=>ai("duckBtn").classList.toggle("active",this.duck=!this.duck)}look(t,e,i=!1){let r=this.hooks.game().p,s=(i?2.7/Math.max(innerHeight,390):.0023)*this.hooks.sens()*(1-r.aim*.46);r.yaw+=t*s,r.pitch=Ye(r.pitch-e*s,-1.38,1.38)}capture(){if(!(this.touch||this.locked||!this.canvas.requestPointerLock))try{this.canvas.requestPointerLock()?.catch(()=>{})}catch{}}release(){document.pointerLockElement&&document.exitPointerLock(),this.keys.clear(),this.clicks.clear(),this.stickX=this.stickY=0,this.melee=this.jump=this.reload=this.single=this.aim=this.duck=!1,ai("duckBtn").classList.remove("active"),ai("aimBtn").classList.remove("active"),ai("stick").querySelector("i").style.transform=""}read(t){let e=r=>+this.keys.has(r),i=Qf();return i.forward=e("KeyW")-e("KeyS")-this.stickY,i.side=e("KeyD")-e("KeyA")+this.stickX,i.sprint=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||Math.hypot(this.stickX,this.stickY)>.88,i.jump=this.jump,i.reload=this.reload,i.duck=this.duck||this.keys.has("KeyC"),i.aim=this.aim||this.clicks.has(2)||this.keys.has("KeyZ"),i.melee=this.melee||this.keys.has("KeyV")||this.keys.has("KeyE")||this.clicks.has(1)||this.clicks.has(6),i.fire=this.single||this.clicks.has(0)||this.clicks.has(5)||this.keys.has("KeyX"),this.melee=this.jump=this.reload=this.single=!1,this.look((e("ArrowRight")-e("ArrowLeft"))*t*990,(e("ArrowDown")-e("ArrowUp"))*t*640),i}};var Qh=class{constructor(t){J(this,"geometry",new Ve);J(this,"lines");J(this,"points",new In(new Float32Array(384),3).setUsage(w0));J(this,"ttl",0);this.geometry.setAttribute("position",this.points),this.lines=new Ir(this.geometry,new Co({transparent:!0,depthWrite:!1,blending:Ur})),this.lines.visible=!1,this.lines.frustumCulled=!1,this.lines.renderOrder=9,t.add(this.lines)}fire(t,e,i){e.updateMatrixWorld();let r=new z((1-i)*.1,-.142,-.95).applyMatrix4(e.matrixWorld),s=new z(t.x,t.y,t.z);this.lines.material.color.set(t.kind==="kill"?16759907:6747391);let o=0,a=c=>this.points.setXYZ(o++,c.x,c.y,c.z),h=c=>(Math.random()-.5)*c;for(let c=0;c<2;c++){let l=r;for(let d=1;d<=13;d++){let f=r.clone().lerp(s,d/13);d!==13&&f.add(new z(h(.09),h(.09),h(.09))),a(l),a(f),l=f}}for(let c=0;c<22;c++)a(s),a(s.clone().add(new z(h(.7),h(.65),h(.65))));this.points.needsUpdate=!0,this.ttl=.099}update(t){this.ttl-=t,this.lines.visible=this.ttl>0,this.lines.material.opacity=this.ttl*10,this.ttl>.05?this.geometry.setDrawRange(0,96):this.geometry.setDrawRange(52,44)}};var At=n=>document.getElementById(n),ze=n=>document.querySelector(n),Tn=(n,t)=>{At(n).textContent!==t&&(At(n).textContent=t)},Wo=n=>String(n).padStart(2,"0"),hf=(n,t,e)=>{At(n).title=e,At(n).setAttribute("aria-label",e),ze("#"+n+" use").setAttribute("href","#"+t)},tu=ze("#view");async function Oy(){let n=new $h,t=new vc(ze("#song"),n);await Wi("Starting the 3D view",14),tu.addEventListener("webglcontextlost",k=>{k.preventDefault();let G=document.querySelector("dialog[open]");G&&G.close(),document.exitPointerLock?.(),t?.stop(),Ri.fail("Graphics interrupted","The browser stopped the 3D view. Restart with low graphics to reduce memory use.")});let e=tu.getContext("webgl2",{alpha:!1,antialias:!br,powerPreference:br?"default":"high-performance"});if(!e){Ri.fail("WebGL 2 unavailable","This view can\u2019t start 3D graphics. Open the private link directly in Safari or try a desktop browser with hardware acceleration.");return}Qp(ze("#title"),br);let i=new Jh(tu,e,br);await i.prepare(),await Wi("Preparing the infected",78);let r=new Ih(i.world,i.material),s=new Lh(i.material),o=new Qh(i.world),a=new co(!0);for(let[k,G]of[[.08,11.05],[-1.83,3],[1,-2],[-4.5,-4],[2.4,-9]]){let ut=a.add(k,G);ut.yaw=Math.atan2(-.7-k,14.6-G),ut.walk=2*ut.id}let h=new co,c="home",l=()=>c==="play",d=0,f=0,g=0,p=0,m=0,x=0,u=!0,b=ze("#dialog"),y=ze("#blockMap"),M=-1;function v(){return Xt(h.p)||![0,3,7].includes(Hi(h.p))}let E={quality:br?0:1,sens:100,vol:65,music:62,rain:!0,bob:!0,meter:!1,muted:!1},_={...E},T=fa?"DeadCurrent:touch:1":"DeadCurrent:settings:1";try{Object.assign(_,JSON.parse(localStorage.getItem(T)||"{}"))}catch{}Au&&(_.quality=0,_.rain=!1);let S=new jh(tu,{active:l,game:()=>h,pause:()=>U(),summon:()=>H(),sens:()=>_.sens/100});function w(){_.quality=Number.isFinite(_.quality)?Ye(Math.round(_.quality),0,2):E.quality,i.quality!==_.quality&&(i.quality=_.quality,i.resize()),n.muted=_.muted,n.volume=_.vol/100,t.mix(_.music/100),n.levels(l(),_.rain,v());let k=_.vol===0||_.muted;hf("mute",k?"muted":"speaker",k?"Enable sound":"Mute sound");for(let G of["quality","sens","vol","music"])ze("#"+G).value=String(_[G]);for(let G of["rain","bob","meter"])ze("#"+G).checked=_[G];At("fps").hidden=!_.meter;try{localStorage.setItem(T,JSON.stringify(_))}catch{}u=!0}for(let k of["quality","sens","vol","music"]){let G=ze("#"+k);G.oninput=()=>{_[k]=Number(G.value),k==="vol"&&(_.muted=!1),w()},k==="vol"&&(G.onchange=()=>{n.start(),w(),n.click()})}for(let k of["rain","bob","meter"]){let G=ze("#"+k);G.onchange=()=>{_[k]=G.checked,w()}}At("defaults").onclick=()=>{Object.assign(_,E),w()},At("mute").onclick=()=>{n.start(),_.vol?_.muted=!_.muted:(_.vol=65,_.muted=!1),w(),n.click()},At("fullscreen").hidden=!document.fullscreenEnabled,At("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{At("fullscreen").hidden=!0}},document.addEventListener("fullscreenchange",()=>{let k=!!document.fullscreenElement;hf("fullscreen",k?"shrink":"expand",k?"Exit full screen":"Full screen")});for(let k of document.querySelectorAll("[data-panel]"))k.onclick=()=>{At("options").hidden=k.dataset.panel!=="options",At("controls").hidden=k.dataset.panel!=="controls",b.showModal(),b.scrollTop=0};b.onclick=k=>{if(k.target===b){let G=b.getBoundingClientRect();(k.clientX<G.left||k.clientX>G.right||k.clientY<G.top||k.clientY>G.bottom)&&b.close()}},At("closeDialog").onclick=()=>b.close(),document.addEventListener("click",k=>{k.target.closest("button")&&!l()&&(n.start(),n.levels(!1,_.rain),n.click())});function C(){let k=c==="home",G=l();if(At("home").hidden=!k,At("intermission").hidden=k||G,At("overlay").hidden=G,At("hud").hidden=!G,At("pauseBtn").hidden=!G,At("mapBtn").hidden=!G,At("summon").hidden=h.mode!=="field",At("damage").style.opacity="0",G||S.release(),!G&&!k){let ut=h.mode==="field",Ut=h.state==="won",Lt=h.state==="lost";Tn("runName",ut?"Field Test":"The Blackout"),Tn("endTitle",Ut?"Survived":Lt?"Overrun":"Paused"),Tn("results",(ut?"":"Wave "+Wo(h.wave)+"  /  ")+h.kills+" down  /  "+Math.floor(h.time/60)+":"+Wo(Math.floor(h.time%60))),ze("#continue span").textContent=Ut?"Go endless":Lt?"Try again":"Resume",At("again").hidden=Lt,ze("#again span").textContent=ut?"Reset test":"Restart run"}(k||c==="end")&&t.stop(),t.setActive(G),n.levels(G,_.rain,v()),d=performance.now(),f=0,u=!0,document.activeElement?.blur()}function I(k=!1){t.stop(),h=new co(k),o.ttl=0,D()}function D(){c="play",n.start(),C(),n.click(),S.capture()}function U(){l()&&(c="paused",C())}function H(){l()&&h.mode==="field"&&h.summon()}let B=!1;function tt(){y.open&&(y.close(),B&&c==="paused"&&!document.hidden&&D())}function W(){if(b.open||y.open||!At("boot").hidden)return;B=l(),B&&U();let k=c==="home"?0:Xt(h.p)?h.p.x<10?-1:6:Hi(h.p),G=h.mode==="field"&&c==="paused",ut=G?Nt=>{h.relocate(Nt)&&(B=!0,o.ttl=0,tt())}:void 0,Ut=ze("#floorPlan"),Lt=c==="home"?Cn[0]:h.p,L=c==="home"?"search":h.task;id(Ut,Lt,k,ut,L,c!=="home"&&h.freight.linked),At("routeCaption").hidden=L==="search"||Xt(Lt),ze("#routeCaption b").textContent=L==="open"?"Truck 04 open":"Truck 04 \xB7 rear",Ut.style.cursor=G?"pointer":"default";let ce=At("destinations");ce.replaceChildren(),Cn.forEach(({name:Nt,color:Mt},_t)=>{let ie=document.createElement(G?"button":"div"),yt=document.createElement("b");yt.textContent=String(_t+1),yt.style.backgroundColor=Mt,ie.classList.toggle("here",_t===k),ie.append(yt,document.createTextNode(Nt)),ut&&(ie.setAttribute("aria-label","Travel to "+Nt),ie.onclick=()=>ut(_t)),ce.append(ie)}),Tn("where",c==="home"?"Start on Mercer Street":Ec(h.p)??Cn[k].name),At("drills").hidden=!G,At("cellarTest").onclick=()=>{!G||!h.relocate(3)||(Object.assign(h.p,{x:-24.55,z:-16,yaw:Math.PI/2,pitch:-.315}),B=!0,o.ttl=0,tt())},At("liftTest").onclick=()=>{!G||!h.relocate(4)||(Object.assign(h.p,{x:-23.45,z:16,yaw:-Math.PI/2,pitch:.09}),B=!0,o.ttl=0,tt())},At("truckTest").hidden=L!=="carrying",At("truckTest").onclick=()=>{!G||!h.truckTest()||(B=!0,o.ttl=0,tt())},At("mapHelp").hidden=G,At("practice").onclick=()=>{!G||!h.practice()||(B=!0,o.ttl=0,tt())},Tn("mapHelp",G?"Choose a location to travel and reset targets.":c==="home"?"Use Field Test to jump between locations.":"The orange arrow shows your position and heading."),ze("#mapReturn span").textContent=B?"Resume":"Back",y.showModal(),y.scrollTop=0}At("mapReturn").onclick=tt,y.oncancel=k=>{k.preventDefault(),tt()},At("mapBtn").onclick=At("mapLink").onclick=W,window.addEventListener("keydown",k=>{k.code!=="KeyM"||k.repeat||k.metaKey||k.altKey||k.ctrlKey||(k.preventDefault(),y.open?tt():W())}),At("pauseBtn").onclick=U,At("start").onclick=()=>I(),At("field").onclick=()=>I(!0),At("summon").onclick=H;let ot=At("freight");function ft(){!l()||!h.useFreight()||(ot.blur(),ot.hidden=!0)}ot.onclick=ft,window.addEventListener("keydown",k=>{k.code==="KeyG"&&!k.repeat&&!k.metaKey&&!k.ctrlKey&&!k.altKey&&ft()});let bt=At("jukebox");function qt(){!l()||!bu(h.p)||(n.click(),t.toggle(),bt.blur())}bt.onclick=qt,window.addEventListener("keydown",k=>{k.code==="KeyJ"&&!k.repeat&&!k.metaKey&&!k.ctrlKey&&!k.altKey&&qt()}),At("again").onclick=()=>I(h.mode==="field"),At("continue").onclick=()=>{if(h.state==="lost")return I();h.state==="won"&&(h.endless=!0,h.nextWave()),D()},At("mainMenu").onclick=()=>{c="home",o.ttl=0,C()};let Wt=ze("#direction").getContext("2d"),me="";function re(){let k=h,G=k.p,ut=k.mode==="field";Tn("wave",ut?"Field test":"Wave "+Wo(k.wave)),Tn("left",k.remaining+" infected");let Ut=Xt(G)?6:Hi(G);Ut!==M&&(M=Ut,n.levels(!0,_.rain,v())),Tn("area",Ec(G)??Cn[M].name),Tn("capacity","/ "+k.capacity),At("job").hidden=k.task==="search";let Lt=k.task==="carrying"?"Key \xB7 Truck 04 rear":"Truck 04 open";ze("#job span").textContent!==Lt&&(ze("#job span").textContent=Lt),At("job").classList.toggle("done",k.task==="open");let L=k.climbTarget(),ce=k.standing(),Nt=At("actionCue"),Mt="",_t=S.touch?"Tap":"Space";G.climb?.ride?Mt=G.climb.ride.up?"Going up":"Going down":G.climb?Mt="Climbing":L?.ride?Mt=(S.touch?"Ladder":_t+" / Ladder")+(L.ride.up?" up":" down"):L?Mt=(S.touch?"\u2191":"Space")+"  /  Climb "+L.surface.label:au(G)?Mt="Auditorium locked":k.freight.hint(G)?Mt=k.freight.hint(G):k.notice>0?Mt=k.objective:k.atTruck&&k.task==="search"?Mt="Locked \xB7 Dispatch key required":k.task==="search"&&G.y>=Rt&&Gi(G)?.side===-1?Mt="Collect the key":ut&&ce&&!Ec(G)&&(Mt=ce.label),Nt.hidden=!Mt||!!G.reload||!!G.swing,Mt&&ze("#actionCue span").textContent!==Mt&&(ze("#actionCue span").textContent=Mt);let ie=L?.ride?L.ride.up?"Ladder up":"Ladder down":L?"Climb":"Jump";me!==ie&&(me=ie,hf("jumpBtn",L?.ride?"ladder":L?"climb":"jump",ie),At("jumpBtn").classList.toggle("available",!!L),At("jumpBtn").classList.toggle("down",L?.ride?.up===!1));let yt=au(G)||_c(G)||k.freight.hint(G)?"serviceKey":L?.ride||G.climb?.ride?"ladder":L||G.climb||!k.notice&&!k.atTruck&&!Gi(G)?"climb":"serviceKey",Zt=ze("#actionCue use");Zt.getAttribute("href")!=="#"+yt&&Zt.setAttribute("href","#"+yt),At("meleeBtn").classList.toggle("striking",G.swing>.15),At("meleeBtn").classList.toggle("contact",G.impact>0),Tn("hp",String(G.hp)),Tn("charge",Wo(G.charge)),ze("#health div").style.width=G.hp+"%",ze("#health div").style.background=G.hp<=40?"var(--ember)":"var(--paper)",At("charge").style.color=G.charge<6?"var(--ember)":"var(--paper)",At("damage").style.opacity=String(Math.max(G.hurt*1.74,G.hp<=20?.28:0)),At("reticle").style.opacity=String(1-G.aim),At("reticle").style.transform="translate(-50%,-50%) scale("+(1+G.kick*.6+.17*G.moving)+")",At("hitmark").style.opacity=String(G.hit*9),At("hitmark").style.color=G.impact>0?"#ffbd75":G.critical?"#ff7034":"white",At("loadingCell").hidden=G.reload===0||!!G.swing||!!G.climb,ze("#loadingCell i").style.width=(1-G.reload/va)*100+"%",Tn("callout",k.delay>0?(k.wave===1?"Survive "+Du+" waves":"Wave "+Wo(k.wave-1)+" clear")+"  \xB7  "+Math.ceil(k.delay):"");let Pe="";k.time<7&&(S.touch?Pe=k.time>3.65?"\u2191  Jump or climb  /  Fist  Melee":"Left stick to move  /  Drag to look":S.locked?Pe=ut?"F  Spawn   /   V  Melee   /   M  Map":"WASD  Move   /   Click  Fire   /   V  Melee   /   M  Map":Pe="Drag to look  /  X  Fire  /  V  Melee  /  P  Pause");let fe=k.freight.action(G);ot.hidden=!fe,fe&&(Tn("freightAction",fe),Tn("freightLabel",fe==="Open hatch"?"Rialto  \xB7  Receiving":fe==="Unlock tunnel"?"B1  \u21C4  P2  \xB7  Both gates":fe==="Unlock shutter"?"Freight 01  \xB7  Manual release":fe.startsWith("Ride")?"Walk out to "+(Xt(G)?"B1":"Service Alley"):"Freight 01  \xB7  "+(Xt(G)?"B1":"Service Alley")));let P=bu(G);if(bt.hidden=!P,P){Tn("jukeAction",t.action);let A=Math.floor(t.time),V=Math.floor(A/60)+":"+Wo(A%60);Tn("jukeTitle",t.failed?"Audio unavailable":t.engaged?t.muted?"Muted":t.playing?"tronnald  \xB7  "+V:"Loading record\u2026":"Stratospheric Dogfight"),bt.classList.toggle("spinning",t.playing),At("jukeTime").style.transform="scaleX("+(t.duration?t.time/t.duration:0)+")"}At("help").hidden=!Pe||P||!!fe||!!k.freight.hint(G),Tn("help",Pe),Wt.clearRect(0,0,360,360);for(let A of k.mobs)if(A.hp>0){if(Xt(A)!==Xt(G)&&Math.abs(A.y-G.y)>2.2)continue;let V=A.x-G.x,j=A.z-G.z,it=Math.hypot(V,j),Z=Math.atan2(V,-j)-G.yaw;if(Math.cos(Z)>.76&&it>2)continue;Wt.save(),Wt.translate(180,180),Wt.rotate(Z),Wt.fillStyle=it<3?"#ff4917":it<9?"#ff8242":"#f4e7c8",Wt.globalAlpha=Ye(1.1-it*.035,.42,.97),Wt.beginPath(),Wt.moveTo(0,-169),Wt.lineTo(-10,-150),Wt.lineTo(0,-155),Wt.lineTo(10,-150),Wt.closePath(),Wt.shadowColor="black",Wt.shadowBlur=5,Wt.fill(),Wt.restore()}}function $(k){let G=i.material.uniforms,ut=i.w/i.h;if(i.street.syncItems(c==="home"?a:h),i.street.syncCellar(c==="home"?a.freight:h.freight),i.street.syncFreight(c==="home"?a.freight:h.freight),i.street.syncRecord(t.playing,t.time,t.pulse()),c==="home"){let Ut=ut<1?.216-ut*.45:-.06;i.view(-.7,1.26,14.6,Ut+.008*Math.sin(g*.23),ut<1?.134:.078,0,ut<1?72:60);for(let Lt of a.mobs)Lt.walk=Lt.id*2+Math.sin(g*1.84+Lt.id)*.24;r.update(a.mobs,g+1.5),G.flash.value=0,o.update(0),i.draw(g+.43,_.rain)}else{let Ut=h,Lt=Ut.p,L=_.bob?Lt.moving*(1-Lt.aim):0;r.update(Ut.mobs,Ut.time);let ce=(ut<1?77:65)-Lt.aim*20;i.view(Lt.x,Lt.y+Lt.eye+rn(Lt.x,Lt.y)+Math.sin(2*Lt.bob)*.021*L-(_.bob?Lt.land*.052:0),Lt.z,Lt.yaw,Lt.pitch,.008*L*Math.cos(Lt.bob)+(_.bob?Lt.impact*.096:0),ce),G.pulse.value.set(Lt.x+Math.sin(Lt.yaw),Lt.y+Lt.eye+rn(Lt.x,Lt.y)-.1,Lt.z-Math.cos(Lt.yaw)),G.flash.value=Lt.flash/.075,o.update(k);for(let Nt of Ut.effects)n.play(Nt,Ut),["hit","kill","impact"].includes(Nt.kind)&&o.fire(Nt,i.camera,Lt.aim);Ut.effects.length=0,i.draw(Ut.time,_.rain),s.draw(i.renderer,Ut,ut),l()&&re()}}function nt(k){if(Ri.stopped()||(requestAnimationFrame(nt),document.hidden)||!l()&&!u&&(c!=="home"||b.open||y.open||k-p<1e3/(br?15:24)))return;let G=Ye((k-d)/1e3,0,.12);if(d=k,p=k,u=!1,l()){for(f+=G;f>=_a;)h.tick(S.read(_a)),f-=_a;h.state!=="running"&&(c="end",C())}else c==="home"&&(g+=G);$(G),x++,k-m>700&&(Tn("fps",Math.round(x*1e3/(k-m))+" FPS"),x=0,m=k)}if(window.addEventListener("resize",()=>{i.resize(),u=!0}),w(),C(),await Wi("Lighting Mercer Street",92),$(0),e.isContextLost())throw new Error("Lost graphics context at startup");Ri.ready(),m=d=performance.now(),requestAnimationFrame(nt)}Oy().catch(n=>{console.error(n),Ri.fail("Startup interrupted","Use low graphics to restart. If the error returns, open the private game link in a standalone browser.")});})();
