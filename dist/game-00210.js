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
"use strict";(()=>{var jp=Object.defineProperty;var Qp=(i,t,e)=>t in i?jp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var $=(i,t,e)=>Qp(i,typeof t!="symbol"?t+"":t,e);var Rr={x:-14.25,z:-12.52},pi=-18.24,ii=-10.55,mi=-15.85,gi=-12.65,Ya=[{x1:mi,x2:gi,start:-13.9,end:-17.05,low:0,high:2.03,n:11},...[[pi,mi],[gi,ii]].map(([i,t])=>({x1:i,x2:t,start:-17.05,end:-13.9,low:2.03,high:4.06,n:11})),{x1:pi,x2:-16.05,start:-11.75,end:-6.95,low:4.06,high:7.5,n:19}],Ao=Ya.flatMap(i=>Array.from({length:i.n},(t,e)=>({x:(i.x1+i.x2)/2,z:i.start+(e+.5)*(i.end-i.start)/i.n,w:i.x2-i.x1,d:Math.abs(i.end-i.start)/i.n,h:i.low+(e+1)*(i.high-i.low)/i.n,bottom:i.low})));function Cn(i,t,e,n,r,s){return{x:(i+t)/2,z:(e+n)/2,w:t-i,d:n-e,bottom:r,h:s}}var Lh=[Cn(pi,ii,-18.94,-17.05,0,2.03),Cn(pi,ii,-13.9,-5.18,4.06-.26,4.06),Cn(-16.05,ii,-11.75,-5.18,7.5-.24,7.5),Cn(pi,-16.05,-6.95,-5.18,7.5-.24,7.5)],Za=[...Ao,...Lh,...[[-18.55,pi],[ii,-10]].flatMap(([i,t])=>[Cn(i,t,-19,-13.9,0,11),Cn(i,t,-13.9,-5,3.29,11)]),Cn(pi,mi,-13.9-.13,-13.9,0,2.03),Cn(gi,ii,-13.9-.13,-13.9,0,2.03),Cn(pi,ii,-19.1,-18.91,0,11),Cn(pi,ii,-5.18,-5,0,11),Cn(-16.05,ii,-12,-11.75,7.5,11),Cn(-12.4,ii,-10.85,-5.18,4.06,4.06+1.22),Cn(mi,gi,-13.9-.08,-13.9,4.06,4.06+1),...Ao.filter(i=>i.bottom===2.03).map(i=>Cn(i.x<-14.25?mi-.06:gi-.06,i.x<-14.25?mi+.06:gi+.06,i.z-i.d/2,i.z+i.d/2,0,i.h)),Cn(-16.12,-16,-11.75,-6.95,4.06,7.5)];function Ze(i){return i.y===void 0||i.x<pi||i.x>ii||i.z<-18.94||i.z>-5.18||i.y<0?0:i.z<-17.05?2:i.z<-13.9?i.x<mi?3:i.x>gi?4:1:i.y<2.6?0:i.x<-16.05&&i.z>=-11.75?i.z<-6.95?6:7:i.y>=6.65?7:5}function Dh(i){let t=Ze(i);return t===7?"Rialto \xB7 Auditorium doors":t===6?"Rialto \xB7 Balcony stairs":t===5?"Rialto \xB7 Concessions":t?"Rialto \xB7 Grand staircase":void 0}var Uh=i=>Ze(i)===7&&i.z<-10.1&&Math.abs(i.x+13.32)<2.15,Vf={x:-14.25,z:-12,w:8.5,d:14,h:7.5,kind:"rialto"};function Gf(i,t){if(i===7)return 7.5;if(i===5)return 4.06;if(i===2)return 2.03;if(!i)return 0;let e=Ya[i===1?0:i===6?3:1];return e.low+(t-e.start)*(e.high-e.low)/(e.end-e.start)}function Wf(i){let t=Ze(i);if(t)return{...Vf,host:Vf,h:Gf(t,i.z),label:Dh(i)}}function Hf(i,t,e,n){if(i<pi+e||i>ii-e||t<-18.91+e||t>-5.18-e)return!1;let r=i>mi&&i<gi;return t>-17.05-e&&t<-13.9+e&&(Math.abs(i-mi)<e+.075||Math.abs(i-gi)<e+.075)?!1:n===1||!n?t<=-17.05||r:t<-13.9?n!==5||!r:n===2||n===3||n===4?!r:t<-13.9+e+.07&&r?!1:n===7?i<-16.05-e-.06||i>-16.05+e+.06&&t>=-11.75+e+.1||t>=-6.95+e+.06:n===6?i<-16.05-e-.06||t<-11.75-e:t>=-11.75-e&&i<-16.05+e+.06&&i>=-16.05-e-.06?!1:t>=-11.75&&i<-16.05?n===5&&t<-6.95:!(i>-12.4-e&&t>-10.85-e)}function Xf(i,t,e,n){let r=Ze(i);if(!r&&(i.y<0||i.z<-13.9||i.z>=-13.9+n+.11||i.x<=mi+n+.075||i.x>=gi-n-.075||i.z>=-13.9+n&&(i.z+e>=-13.9+n||i.x+t<=mi+n+.075||i.x+t>=gi-n-.075)))return!1;if(Hf(i.x+t,i.z,n,r)&&(i.x+=t),Hf(i.x,i.z+e,n,r)&&(i.z+=e),r===1&&i.z>=-13.9||r===6&&i.z<-11.75){let o=r===1?1.46:5.68;i.y>o&&(i.y=o,i.vy=Math.min(0,i.vy))}let s=Gf(Ze(i),i.z);return(i.grounded||i.y<s)&&(i.y=s,i.vy=0,i.grounded=!0),!0}var di=(i,t)=>({x:i,z:t}),Ph=di(-14.25,-18),Eo=di(-17.1,-5.99),Ih=di(-15.22,-6.02),Zs=di(-17.1,-12.79),qa=di(-14.1,-12.79);function qf(i,t){let e=Ze(i),n=Ze(t);if(!e)return Ph;if(e===n&&e!==5&&e!==7)return t;let r=n>e,o=e===3||n===3||!(e===4||n===4)&&(n>=6||(n===5?t.x:i.x)<-14.25)?-17.1:-11.65,a=l=>Math.abs(i.x-l.x)<.28;if(e===1)return r?Ph:Rr;if(e===2){let l=di(r?o:Ph.x,-18);return a(l)?r?di(o,-12.84):Rr:l}if(e===3||e===4)return n>=5?di(e===3?-17.1:-11.65,-12.84):di(e===3?-17.1:-11.65,-18);if(e===5){if(r&&a(Zs))return Eo;if(i.z>-11.97&&(n!==5||t.x<-16.1!=i.x<-16.1||t.x>-12.69&&i.z>-11.15))return i.x<-16.1?Zs:qa;if(n===5)return t.z>-11.75&&t.x<-16.1&&!a(Zs)?Zs:t.z>-11.75&&i.x<-16.1&&!a(qa)||t.z>-10.92&&i.x>-12.72?qa:t;let l=r?Zs:di(o,-12.79);return a(l)&&i.z<-12.15?r?Eo:di(o,-18):l}return e===6?r?Eo:Zs:n===7?i.x<-15.78&&t.z<-6.6||t.x<-15.78&&i.z<-6.6?Ih:t:i.z<-6.5&&i.x>-16.4?Ih:a(Eo)?Zs:Eo}var Yt={top:-16.125,end:-6.5,half:1.375,edge:27.5,inside:33,outside:35.75,landing:-2.02},Ne={west:10,east:26.9,north:-23.5,south:10.5},Zt=i=>i.x>=Yt.edge||(i.y??0)<-1.7,ds=(i,t=0)=>Math.abs(i-Yt.top)<=Yt.half-t+1e-6,Yf=({x:i,z:t})=>{if(t<=Yt.top+Yt.half)return Yt.landing*Math.max(0,Math.min(1,(i-Yt.edge)/(Yt.inside-Yt.edge)));let e=(t-Yt.top-Yt.half)/(Yt.end-Yt.top-2*Yt.half);return Yt.landing+(-4.6-Yt.landing)*Math.min(1,e)},zn=i=>Zt(i)?i.x<Yt.edge?-4.6:Yf(i):0,Zf=i=>i.x<pe.front?"Freight lift":Zt(i)?i.x<-10?"B1 \xB7 Block utilities":i.x<10?"Service tunnel":i.x>=Yt.edge?"P2 \xB7 Access ramp":"P2 \xB7 Lower garage":void 0,Ja=i=>Zt(i)&&i.x>=10&&i.x<12.18&&Math.abs(i.z-Yt.end)<1.32,Pr=[0,1].flatMap(i=>Array.from({length:10},(t,e)=>({x:i?24.06:12.84,z:(e<5?-22:-4.5)+(e%5+.5)*2.7,side:i,n:e+1+i*10}))),Co=[2,8,14,17].map((i,t)=>({...Pr[i-1],kind:"car",w:4.7,d:2.15,h:1.51,paint:[10303273,8492175,13942151,2643572][t]})),Ro=[15.79,21.11].flatMap(i=>[-19.3,-11.2,-1.8,6.3].map(t=>({x:i,z:t,w:.71,d:.71,h:4.38,kind:"column"}))),Po=[[16.1,-15.6,1.58,1.38,1.26],[17.57,-15.39,1.29,1.05,.83],[22.38,-21.89,1.41,1.5,1.62],[12.47,-9.87,1.52,1.44,1.03],[20.53,-3.2,1.42,1.53,1.43],[19.22,3.68,1.45,1.26,1.62],[20.61,3.54,1.21,1.18,.94],[13.67,8.53,1.52,1.35,1.38]].map(([i,t,e,n,r])=>({x:i,z:t,w:e,d:n,h:r,kind:"crate"})),pe={front:-27.5,back:-31.3,z:16,half:1.6},tm={west:pe.front,east:-10,north:9,south:23},Io=i=>Zt(i)&&i.x<=tm.east,Ks=(i,t=0)=>Math.abs(i-pe.z)<=pe.half-t+1e-6,Lo=[[-24.3,9.69,5.2,1.35,3.27,"rack"],[-15.15,9.69,6.8,1.35,3.27,"rack"],[-23.6,22.35,5.6,1.28,3.13,"switchboard"],[-16.7,22.35,6.4,1.28,3.13,"switchboard"],[-21.75,13.25,.78,.78,4.2,"column"],[-15.75,19.25,.78,.78,4.2,"column"],[-21.15,12.15,1.62,1.35,1.36,"crate"],[-19.66,12.15,1.3,1.3,.86,"crate"],[-23.5,19.67,1.64,1.58,1.27,"crate"],[-15.15,18.07,1.62,1.42,1.48,"crate"],[-12.55,12.68,1.45,1.44,.99,"crate"]].map(([i,t,e,n,r,s])=>({x:+i,z:+t,w:+e,d:+n,h:+r,kind:String(s)})),Do=[...Ro,...Po,...Co,...Lo];function $t(i,t,e,n,r=-4.6,s=-.25){return{x:(i+t)/2,z:(e+n)/2,w:t-i,d:n-e,h:s,bottom:r,kind:"wall"}}var{edge:Js,top:Nn,end:si,half:de,inside:Fn,outside:Yi}=Yt,xi=Yi-Fn,Ir=[{z:Nn+de,sign:-1,y:Yt.landing},{z:si-de,sign:1,y:-4.6}];function Nh(i,t=0,e=!1){if(i.x<=Fn)return!0;for(let n of Ir){let r=i.z-n.z;if(r*n.sign<=0)continue;let s=Math.hypot(i.x-Fn,r),o=xi-t;if(s>o)return e&&(i.x=Fn+(i.x-Fn)*o/s,i.z=n.z+r*o/s),!1}return!0}var Uo=[$t(9.8,10,-23.7,-8),$t(9.8,10,-5,10.7),$t(10,27.1,-23.7,-23.5),$t(10,27.1,10.5,10.7),$t(26.9,27.1,-23.5,si-de),$t(26.9,27.1,si+de,10.5)],Fh=[$t(Js,Yi+.2,Nn-de-.2,Nn-de,-4.6,3.54),$t(Js,Fn,Nn+de,Nn+de+.2,-4.6,3.54),$t(Fn-.2,Fn,Nn+de,si-de,-4.6,1.36),$t(Yi,Yi+.2,Nn-de,si+de,-4.6,1.36),$t(26.9,Fn,si-de-.2,si-de,-4.6,-.25),$t(26.9,Yi+.2,si+de,si+de+.2,-4.6,-.25)],Lr=[$t(-27.5,-10,9,23),$t(-10,-1.5,14.5,17.5),$t(-4.5,-1.5,-5,14.5),$t(-4.5,10,-8,-5)],No=[$t(-27.7,-27.5,8.8,14.4),$t(-27.7,-27.5,17.6,23.2),$t(-27.5,-10,8.8,9),$t(-27.5,-10,23,23.2),$t(-10,-9.8,8.8,14.5),$t(-10,-9.8,17.5,23.2),$t(-10,-4.5,14.3,14.5),$t(-10,-1.3,17.5,17.7),$t(-4.7,-4.5,-8.2,14.5),$t(-1.5,-1.3,-5,17.5),$t(-4.5,10,-8.2,-8),$t(-1.5,10,-5,-4.8)],Zi=[$t(-10.36,-9.8,14.5,17.5),$t(9.8,10.36,-8,-5)],Fo=[...Uo,...Fh,...No],Jf=[0,-4.6].map(i=>$t(-27.6,-27.45,14.4,17.6,i,i+3)),em=$t(-31.5,-31.3,14.2,17.8,-4.6,3.1);function zh(i,t=0){if(i.x<Ne.west)return i.x>=pe.back&&i.x<pe.front&&Ks(i.z)||Lr.some(r=>Math.abs(i.x-r.x)<=r.w/2&&Math.abs(i.z-r.z)<=r.d/2);if(!Nh(i,t))return!1;let{x:e,z:n}=i;return e>=Ne.west&&e<=Ne.east&&n>=Ne.north&&n<=Ne.south||e>=Js&&e<=Yi&&ds(n)||e>=Fn&&e<=Yi&&n>=Nn-de&&n<=si+de||e>=Ne.east&&e<=Yi&&Math.abs(n-si)<=de}var Kf=[];function Oh(i,t,e,n,r,s){for(let o=0;o<r;o++){let a={x:i+e*(s?(o+.5)/r:.5),z:t+n*(s?.5:(o+.5)/r)},l=Yf(a);Kf.push({...a,w:s?e/r:e,d:s?n:n/r,h:l,bottom:l-.35})}}Oh(Js,Nn-de,Fn-Js,2*de,66,!0);Oh(Fn,Nn-de,2*de,2*de,1,!0);Oh(Fn,Nn+de,2*de,si-Nn-2*de,83,!1);var nm=Ir.flatMap(({z:i,sign:t,y:e})=>Array.from({length:32},(n,r)=>{let s=(r+.5)*Math.PI/64,o=Fn+xi*Math.cos(s),a=i+t*xi*Math.sin(s);return $t(o-.073,o+.073,a-.073,a+.073,e,e+3.4)})),$f=[...nm,em,$t(-31.5,-27.5,14.2,14.4,-4.6,3.1),$t(-31.5,-27.5,17.6,17.8,-4.6,3.1),$t(-27.6,-27.4,14.4,17.6,-4.6+2.82,0),...Lr.flatMap(i=>[{...i,bottom:-.52,h:-.27},{...i,bottom:-4.6-.2,h:-4.6}]),...Fo,...Kf,$t(10,27.48,-23.5,10.5,-.25,0),$t(10,Yi,-23.5,10.5,-4.6-.25,-4.6),...[[-23.5,Nn-de],[Nn+de,10.5]].map(([i,t])=>$t(Js,Js+.15,i,t,0,3.6))];var xe={west:-27.5,east:27.5,north:-31,south:22},X={start:10.62,end:16.34,north:13.52,south:17.28,steps:22,back:18.18,front:10.45,rail:13.24,stockNorth:5.46,storeNorth:4.56,storeSouth:8.84},hn=(X.north+X.south)/2,Je=({x:i,z:t})=>i>=X.start&&i<X.end&&t>X.north&&t<X.south,Dr=[{kind:"rxShelves",x:13.68,z:4.86,w:6.44,d:.6,h:2.38},{kind:"rxIsland",x:13.39,z:6.98,w:2.28,d:.7,h:1.22},{kind:"rxCounter",x:16.1,z:6.38,w:.88,d:2.44,h:1.03},{kind:"rxDrawers",x:17.94,z:6.78,w:.48,d:3.92,h:2.48}],jf={x:Dr[2].x,z:Dr[2].z+.55,y:Dr[2].h+.03},Ft={x:-14.25,parts:13.7,bay:18.3,back:26,width:5.96,post:1.77,carZ:22.06,rise:2.03},zo=i=>i<-10&&i>-18.5?Ft.back:xe.south,Bh=[-1,1].map(i=>({kind:"hoist",x:Ft.x+i*Ft.post,z:Ft.carZ,w:.57,d:.7,h:4.16})),kh=[{kind:"toolwall",x:Ft.x,z:9.52,w:7.72,d:.94,h:1.07},{kind:"oilRack",x:-17.79,z:22.88,w:.69,d:3.82,h:2.25},{kind:"wheels",x:-10.79,z:24.99,w:.8,d:.8,h:1.43},{kind:"compressor",x:-10.89,z:20.49,w:.89,d:1.01,h:1.75},...Bh],Oo=[{x:Ft.x,z:Ft.carZ,w:2.04,d:4.62,bottom:Ft.rise+.21,h:Ft.rise+.96},{x:Ft.x,z:Ft.carZ+.17,w:1.84,d:2.51,bottom:Ft.rise+.96,h:Ft.rise+1.52},...[-1,1].flatMap(i=>[{x:Ft.x+i*1.2,z:Ft.carZ,w:1.23,d:1.95,bottom:Ft.rise-.012,h:Ft.rise+.23},...[-1.388,1.471].map(t=>({x:Ft.x+i*.98,z:Ft.carZ+t,w:.27,d:.75,bottom:Ft.rise,h:Ft.rise+.77}))])],ps=[{id:"rialto",side:-1,z:-12,size:3.8,label:"Rialto"},{id:"diner",side:-1,z:2,size:3.6,label:"Night Owl"},{id:"auto",side:-1,z:16,size:4.6,label:"Auto shop"},{id:"garage",side:1,z:-17,size:8.6,label:"Parking"},{id:"hotel",side:1,z:-3,size:3.6,label:"Laurel Hotel"},{id:"pharm",side:1,z:11,size:3.8,label:"Pharmacy"}],vn=[{name:"Mercer Street",short:"Mercer",x:-.55,z:12,yaw:0,color:"#e8cab1"},{name:"Night Owl Diner",short:"Diner",x:-14.75,z:3.65,yaw:.02,color:"#7fe2d5",arrival:{x:-14.3,z:6.02,yaw:Math.PI,pitch:-.255}},{name:"Rialto Theatre",arrival:{x:1.25,z:-12,yaw:-Math.PI/2,pitch:.28},short:"Rialto",x:-11.5,z:-12,yaw:-Math.PI/2,color:"#ffac7e"},{name:"Service Alley",short:"Alley",x:-21.2,z:12.9,yaw:-.18,color:"#83c2cb"},{name:"East End Auto",short:"Auto",x:-11.45,z:16,yaw:-Math.PI/2,color:"#c2bd98",arrival:{x:-18.97,z:16,yaw:Math.PI/2,pitch:.015}},{name:"Laurel Hotel",short:"Hotel",x:12.75,z:-3.7,yaw:2.86,color:"#ffb262"},{name:"Parking Garage",short:"Garage",x:11.6,z:-17,yaw:1.49,color:"#9ccaff",arrival:{x:23.72,z:-16.125,yaw:Math.PI/2,pitch:.036}},{name:"Utility Yard",short:"Yard",x:20.65,z:12.8,yaw:.21,color:"#e9c86f"},{name:"Pharmacy Walk",short:"Walk",x:11.6,z:11,yaw:Math.PI/2,color:"#a9e4ae",arrival:{x:.35,z:11,yaw:Math.PI/2,pitch:.013}}];function Ri({x:i,z:t}){return Math.abs(i)<10?0:i<0?i<-18.5?3:t<-5?2:t>9?4:1:t<-10?6:i>18.5?7:t<4?5:8}var $s=[];function Fe(i,t,e,n,r="brick",s=4.18){$s.push({x:(i+t)/2,z:(e+n)/2,w:t-i,d:n-e,finish:r,h:s})}Fe(-27.5,-10,-31,-19,"brick",10);Fe(-27.5,-18.5,19,22,"brick",10);Fe(10,27.5,-31,-24,"concrete",9);Fe(10,27.5,18,22,"brick",9);for(let i of ps){let t=i.z-i.size/2,e=i.z+i.size/2,n=i.side<0,r=n?-18.5:10,s=n?-10:18.5,o=Math.max(i.z-7,n?-19:-24),a=Math.min(i.z+7,n?19:18);if(i.id==="pharm"){Fe(10,18.5,o,X.storeNorth,"shop"),Fe(X.back,18.5,X.storeNorth,t,"rear");for(let[l,c]of[[10,10.51],[12.58,14.38],[17.36,18.5]])Fe(l,c,X.storeSouth,t,"partition");Fe(10,18.5,e,X.north,"partition"),Fe(10,18.5,X.south,a,"shop"),Fe(X.end,18.5,X.north,X.south,"rear",4.06)}else if(i.id==="auto"){for(let[l,c]of[[r,Ft.x-Ft.width/2],[Ft.x+Ft.width/2,s]])Fe(l,c,t-.29,t,"partition"),Fe(l,c,e,e+.29,"partition");for(let[l,c]of[[r,r+.36],[s-.36,s]])Fe(l,c,9.05,t,"shop"),Fe(l,c,e,Ft.back,"shop",5);Fe(r,s,Ft.back-.3,Ft.back,"concrete",5)}else if(i.id==="rialto")Fe(r,s,o,t,"stairwell"),Fe(r,s,e,a,"partition");else for(let l of[!0,!1]){if(!l&&i.id==="garage")continue;let c=n===l?s-.34:r;Fe(c,c+.34,o,t,l?"shop":"rear"),Fe(c,c+.34,e,a,l?"shop":"rear")}}Fe(-18.5,-10,-5.04,-4.75,"partition");Fe(-18.5,-10,8.75,9.05,"partition");Fe(10,18.5,-10.16,-9.8,"partition");Fe(10,18.5,3.75,4.08,"partition");var js={kind:"jukebox",x:-14.3,z:8.26,w:1.12,d:.83,h:1.96},ms=[...Dr,...kh,{kind:"counter",x:-16.4,z:-1.94,w:1.12,d:4.56,h:1.22},{kind:"shelf",x:-14.38,z:-4.48,w:6.88,d:.53,h:2.45},{kind:"booth",x:-11.52,z:-1.96,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-11.52,z:6.12,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-17.02,z:6.12,w:2.14,d:3.17,h:1.31},js,{kind:"desk",x:14.13,z:1.24,w:4.71,d:1.14,h:1.25},{kind:"mail",x:14.19,z:3.43,w:5.6,d:.55,h:2.7},{kind:"sofa",x:14.35,z:-8.91,w:3.55,d:1.1,h:1.16},{kind:"table",x:14.25,z:-6.88,w:1.9,d:1,h:.67},...[11.43,17.05].flatMap(i=>[-6.02,-.06].map(t=>({kind:"column",x:i,z:t,w:.78,d:.78,h:4.2}))),...[17.7,24.55].flatMap(i=>[-21.2,-12.6].map(t=>({kind:"pillar",x:i,z:t,w:.95,d:.95,h:4.35}))),{kind:"island",x:22.74,z:-3.2,w:3.5,d:6.9,h:3.46},{kind:"crate",x:26.38,z:5.9,w:2.06,d:3.14,h:1.56},{kind:"crate",x:-26.35,z:-7.8,w:2.14,d:3.2,h:1.56},{kind:"crate",x:-19.78,z:8.25,w:2.46,d:2.7,h:1.56},{kind:"crate",x:-23.75,z:4.1,w:1.82,d:1.77,h:1.56}],Vh=[...[-8.4,0,8.4].flatMap(i=>[-30.4,21.4].map(t=>({x:i,z:t}))),...[-9.35,9.35].flatMap(i=>[-21,-6,12].map(t=>({x:i,z:t}))),{x:-26.7,z:-18.3},{x:-26.8,z:17.8},{x:-27,z:0},{x:26.7,z:-22.75},{x:26.7,z:16.6},{x:26.7,z:1.5}],Ke=(i,t=0)=>t<-1.7?.15:Math.max(0,Math.min(.15,(Math.abs(i)-6.1)*.25));function Hh(i){let t=js.x-i.x,e=js.z-js.d/2-i.z;return!i.climb&&i.y>=0&&i.y<.75&&e>0&&Math.hypot(t,e)<=2.36&&Math.sin(i.yaw)*t-Math.cos(i.yaw)*(e+.22)>.67*Math.hypot(t,e+.22)&&i.pitch<.69&&i.pitch>-1.33}var Ka=class{constructor(t,e){$(this,"media");$(this,"sound");$(this,"mixer");$(this,"analyser");$(this,"bins",new Uint8Array(128));$(this,"serial",0);$(this,"requested",!1);$(this,"active",!1);$(this,"volume",.6);$(this,"level",0);$(this,"failed",!1);this.media=t,this.sound=e,t.onended=()=>{t.ended&&this.stop()},t.onerror=()=>{this.requested&&t.error&&this.fault()}}get engaged(){return this.requested}get playing(){return this.active&&this.requested&&!this.media.paused&&this.media.readyState>=2}get time(){return this.requested?this.media.currentTime:0}get duration(){return this.media.duration||0}get muted(){return this.volume===0||this.sound.muted||!this.sound.volume}get action(){return this.failed?"Retry jukebox":this.engaged?this.playing?"Stop jukebox":"Cancel loading":"Play jukebox"}connect(){let t=this.sound.ctx;if(!(!t||!this.sound.master||this.mixer))try{let e=t.createGain(),n=t.createAnalyser();n.fftSize=256,n.minDecibels=-68,n.maxDecibels=-8,n.smoothingTimeConstant=.42,t.createMediaElementSource(this.media).connect(n).connect(e).connect(this.sound.master),this.analyser=n,this.mixer=e}catch{}}mix(t){this.volume=t,this.mixer&&this.sound.ctx?this.mixer.gain.setTargetAtTime(.42*t,this.sound.ctx.currentTime,.025):(this.media.muted=this.muted,this.media.volume=t*this.sound.volume*.42)}toggle(){if(this.requested){this.stop();return}this.failed=!1,this.requested=!0,this.start()}setActive(t){t!==this.active&&(this.active=t,this.requested&&(t?this.start():(this.serial++,this.media.pause())))}start(){if(!this.active)return;let t=++this.serial,e=this.media;this.sound.start(),(!e.getAttribute("src")||e.error)&&(e.src=e.dataset.track),this.connect(),this.mixer&&(e.muted=!1,e.volume=1,this.mixer.gain.value=.42*this.volume),this.mix(this.volume);try{e.play().catch(()=>{t===this.serial&&this.fault()})}catch{this.fault()}}fault(){this.stop(),this.failed=!0}stop(){this.serial++,this.requested=!1,this.failed=!1,this.media.pause(),this.media.currentTime&&(this.media.currentTime=0),this.level=0}pulse(){if(!this.playing||!this.analyser)return 0;this.analyser.getByteFrequencyData(this.bins);let t=(this.bins[0]+this.bins[1]+this.bins[2])/765,e=Math.max(0,Math.min(1,(t-.41)*2.6));return this.level+=(e-this.level)*(e>this.level?.82:.32),this.level}};var Ct=4.06,i0=3.28,un=7.51,xs=10.35,im=9.14,gs=[{side:-1,z:2,name:"Night Owl Dispatch"},{side:1,z:11,name:"Pharmacy Stockroom"}],zr={x:-14.22,z:2,y:Ct},On={x:4.35,z:-1.68};function Pi(i){if(i.x>xs-.23&&i.x<=X.back&&i.z>=X.stockNorth&&(i.z<=X.north||i.z<=X.south&&i.x>=X.end))return gs[1];if(-i.x>xs-.23&&-i.x<16.12&&Math.abs(i.z-gs[0].z)<4.14)return gs[0]}function Bo(i,t,e,n,r,s,o){return{x:i,z:t,w:e,d:n,h:r,host:{x:i,z:t,w:e,d:n,h:r,kind:s},label:o}}var ko=[-1,1].map(i=>Bo(i*(un+xs)/2,-4.5,xs-un,53,Ct,"awning","Awning")),Xh=[Bo(-13.1,2,6,8.2,Ct,"office",gs[0].name),Bo((10.1+X.back)/2,(X.stockNorth+X.south)/2,X.back-10.1,X.south-X.stockNorth,Ct,"office",gs[1].name)],qh=[{x:(10+X.back)/2,z:(X.stockNorth+X.north)/2,w:X.back-10,d:X.north-X.stockNorth,h:Ct},{x:(X.end+X.back)/2,z:hn,w:X.back-X.end,d:X.south-X.north,h:Ct}],Qf=(X.end-X.start)/X.steps,tc=Array.from({length:X.steps},(i,t)=>({x:X.start+(t+.5)*Qf,z:hn,w:Qf,d:X.south-X.north,h:Ct*(t+1)/X.steps})),Vo=i=>Math.max(0,Math.min(Ct,(i-X.start)*Ct/(X.end-X.start))),sm=Bo((X.start+X.end)/2,hn,X.end-X.start,X.south-X.north,Ct,"stairs","Pharmacy stairs");function s0(i){return{...sm,h:Vo(i)}}var Ho=[{side:-1,z:-26,count:5,name:"North End"},{side:-1,z:2,count:5,name:"Night Owl"},{side:-1,z:16,count:3,name:"East End Auto"},{side:1,z:-16,count:3,name:"Parking"},{side:1,z:11,count:3,name:"Pharmacy"}].map(i=>({...i,floors:Array.from({length:i.count},(t,e)=>Bo(i.side*(un+xs)/2,i.z,xs-un,5.88,Ct+(e+1)*i0,"escape",i.name+" \xB7 L"+(e+2)))})),r0=[...ko,...Xh,...Ho.flatMap(i=>i.floors)],Qs=Ho.flatMap(i=>{let t=ko.find(e=>e.x*i.side>0);return i.floors.map((e,n)=>{let r=n%2===0?-1:1,s=i.side*im,o=i.z+r*1.86,a=n===0?t:i.floors[n-1],l={x:s,z:o,w:1.26,d:1.34,h:e.h},c=o+r*.55,h=i.z+r*.77;return{tower:i,index:n+1,dir:r,x:s,z:o,plane:c,approach:h,low:a,high:e,side:i.side,hole:l}})}),Ur=new Map([[Xh[1],qh]]);for(let i of Qs){let{high:t,hole:e}=i,n=t.x-t.w/2,r=t.x+t.w/2,s=t.z-t.d/2,o=t.z+t.d/2,a=e.x-e.w/2,l=e.x+e.w/2,c=e.z-e.d/2,h=e.z+e.d/2,f=(u,p,m,x)=>({x:(u+p)/2,z:(m+x)/2,w:p-u,d:x-m,h:t.h});Ur.set(t,[f(n,r,s,c),f(n,r,h,o),f(n,a,c,h),f(l,r,c,h)])}var o0=(i,t,e)=>Math.abs(i.x-t.x)<t.w/2+e-1e-6&&Math.abs(i.z-t.z)<t.d/2+e-1e-6;function Nr(i,t,e=i.y){if(Je(i)||e<Ct-1e-5||Math.abs(i.x)<un-t)return;let n;for(let r of r0)r.h<=e+1e-5&&Math.abs(i.x-r.x)<r.w*.5+t&&Math.abs(i.z-r.z)<r.d*.5+t&&(!Ur.has(r)||Ur.get(r).some(s=>o0(i,s,t)))&&(!n||n.h<r.h||r.host.kind==="office")&&(n=r);return n}function t0(i){let t=i.x<0?-1:1;return Ho.filter(e=>e.side===t).reduce((e,n)=>Math.abs(e.z-i.z)<Math.abs(n.z-i.z)?e:n)}function ec(i){let t=Zf(i)??Dh(i);if(t)return t;if(i.x<-10&&i.x>-18.5&&i.y<Ct&&i.z>9.05){if(i.z<Ft.parts)return"East End \xB7 Parts";if(i.z>Ft.bay)return"East End \xB7 Lift bay"}if(Je(i))return"Pharmacy stairs";if(i.y<Ct&&i.x>10&&i.x<=X.back&&i.z>X.storeNorth&&i.z<X.storeSouth)return"Pharmacy";if(i.climb?.ride)return i.climb.ride.ladder.tower.name+" \xB7 Ladder";if(i.y>=Ct-.001)return Pi(i)?.name??Nr(i,.32)?.label}function a0(i,t){return{x:i.x,z:i.approach,surface:t?i.high:i.low,ride:{ladder:i,up:t}}}function Yh(i,t){if(!i.grounded||i.climb||i.y<Ct-.001)return null;for(let e of Qs){let n=Math.abs(i.y-e.low.h)<.01;if(!n&&Math.abs(i.y-e.high.h)>.01)continue;let r=(i.z-e.tower.z)*e.dir;if(!(-Math.cos(t)*e.dir<.56||Math.abs(i.x-e.x)>.64||r<.28||r>2.13))return a0(e,n)}return null}var Gh=i=>{let t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)};function c0(i){let t=i.climb,{ladder:e}=t.ride,n=t.progress,r=Gh(n/.2),s=Gh((n-.8)/.2);i.x=t.from.x+(e.x-t.from.x)*r,i.z=t.from.z+(e.z-t.from.z)*r+(t.z-e.z)*s;let o=Gh((n-.21)/.58);i.y=t.from.y+(t.surface.h-t.from.y)*o+.045*Math.sin(Math.PI*n)}function l0(i,t,e,n){let r=Math.sign(i.x),s=Math.hypot(t,e);if(t*r<.32*s||!s||i.y>=Ct||i.y<2.25)return null;let o=un-.32-Math.abs(i.x);if(o<-.03||o>n*t*r/s)return null;let a=i.z+Math.max(0,o+.27)*e/(t*r);return a<xe.north+.34||a>xe.south-.34?null:{x:r*(un+.52),z:a,surface:ko[r===1?1:0]}}var Fr=[],Zh=[];function $e(i,t,e,n,r,s=3.75,o=30){Fr.push({x:i*(t+e)*.5,z:(n+r)*.5,w:e-t,d:r-n,h:o,bottom:s})}for(let{side:i,z:t}of gs){if($e(i,10,10.45,-31,t-1.28,3.75,Ct+2.8),$e(i,10,10.45,t+1.28,22,3.75,Ct+2.8),i>0?$e(i,10,18.5,-31,22,Ct+2.8):($e(i,10,18.5,-31,-19,Ct+2.8),$e(i,10,18.5,-5,22,Ct+2.8),$e(i,10,18.5,-19,-5,11.1)),i===1){$e(1,10.38,18.5,-31,X.stockNorth),$e(1,10.38,18.5,X.south,22),$e(1,X.back,18.5,X.stockNorth,X.south),$e(1,10.38,X.end,X.rail,X.north,Ct,Ct+1.16),$e(1,10.38,X.front,X.north,X.south),$e(1,X.front,X.back,X.stockNorth,X.stockNorth+.76,Ct,Ct+2.46);continue}$e(i,10.38,18.5,-31,-19),$e(i,10.38,18.5,-5,t-3.96),$e(i,10,10.55,-19,-5,Ct+2.8),$e(i,10.38,18.5,t+3.96,22),$e(i,15.87,18.5,t-3.96,t+3.96),$e(i,14.76,15.9,t-2.31,t+2.31,Ct,Ct+1.05);for(let e of[-1,1])$e(i,11.36,15.28,t+e*3.53-.44,t+e*3.53+.44,Ct,Ct+2.53)}for(let i of r0)for(let t of Ur.get(i)??[i])Zh.push({...t,bottom:i.h-(i.host.kind==="awning"?1.12:.16)});for(let i of Qs){Fr.push({x:i.x,z:i.plane,w:1.06,d:.074,bottom:i.low.h,h:i.high.h+.91});for(let t of[-1,1])Fr.push({x:i.x+t*i.hole.w/2,z:i.z,w:.056,d:i.hole.d,bottom:i.high.h,h:i.high.h+.88})}var ja=[...Fr,...Zh];function h0(i){if(i.climb?.ride)return 32;if(Je(i))return Ct+2.72;if(i.y<Ct-.001)return 1/0;if(Pi(i))return Ct+2.72;for(let t of Zh)if(t.h>i.y+.01&&Math.abs(t.x-i.x)<=t.w*.5+.12&&Math.abs(t.z-i.z)<=t.d*.5+.12)return t.h-.23;return 32}function u0(i,t,e,n){let r=i.x,s=i.z,o=Nr(i,n),a=o?.host.kind==="escape"&&i.y-o.h<.95?o:void 0,l=c=>i.y<c.h-1e-4&&i.y+1.56>c.bottom&&Math.abs(i.x-c.x)<c.w/2+n-1e-6&&Math.abs(i.z-c.z)<c.d/2+n-1e-6;i.x+=t,a&&Math.abs(i.x)<un+n&&(i.x=Math.sign(r)*(un+n)),ja.some(l)&&(i.x=r),i.z=Math.max(xe.north+n,Math.min(xe.south-n,i.z+e)),a&&Math.abs(i.z-a.z)>a.d/2-n&&(i.z=a.z+Math.sign(i.z-a.z)*(a.d/2-n)),ja.some(l)&&(i.z=s)}function e0(i,t){return{x:i.x,z:i.approach,board:a0(i,t),fromY:t?i.low.h:i.high.h}}function Jh(i,t){let n=t.filter(r=>r.x*i.x>0).reduce((r,s)=>Math.abs(r.z-i.z)<Math.abs(s.z-i.z)?r:s);return{x:n.x-Math.sign(n.x)*(n.w/2+.49),z:n.z,roof:n}}function rm(i,t,e){let{x:n,z:r,roof:s}=Jh(t,e),o=i.grounded&&e.find(a=>i.x*t.x>0&&Math.abs(a.h-i.y)<.02&&o0(i,a,.27));if(o){let a=Math.sign(o.x);return{x:o.x+a*.51,z:o.z,fromY:o.h,board:{x:a*(un+.52),z:o.z,surface:ko[a>0?1:0],leap:!0}}}return{x:n,z:r,fromY:0,board:{x:s.x,z:s.z,surface:s}}}function om(i,t){let e=Pi(i),n=Pi(t),r=e??n;if(!r||e===n)return t;let s=!!e,o=r.side;return Math.abs(i.z-r.z)>.58?{x:o*(s?11.48:8.85),z:r.z}:{x:o*(s?8.85:11.48),z:r.z}}var f0={x:X.start+1,z:hn},Wh={x:(X.end+X.back)/2,z:hn},Qa={x:Wh.x,z:11.7},n0=i=>i.x>=X.end&&i.z>X.rail-.42,Kh=i=>Pi(i)===gs[1]||Je(i)?f0:null;function am(i,t){return n0(i)&&t.x<X.end+.34||n0(t)&&i.x<X.end+.34?Qa:t}function $a(i,t){let e=om(i,t);if(Pi(i)===gs[1])return am(i,e);if(Pi(i))return e;let n=Math.sign(i.x)*8.03;return Math.abs(e.z-i.z)>1.02?Math.abs(i.x-n)>.18?{x:n,z:i.z}:{x:n,z:e.z}:e}function d0(i,t,e){let n=t.climb??t,r=t.climb?.surface.h??t.y,s=r>=Ct-.001?Nr({x:n.x,z:n.z,y:r},.32):void 0,o=i.y>=Ct-.001?Nr(i,.27):void 0,a=Je(n);if(Je(i))return a?n:s&&s.x>0?Wh:{x:9.42,z:hn};if(!o)return s?Kh(n)??rm(i,n,e):null;if(o===Xh[1]&&(!s||s.x<0))return i.x<X.end+.34&&i.z<X.rail?Qa:i.z<X.north+.46?Wh:a?n:f0;if(o===ko[1]&&a)return $a(i,Qa);let l=t0(i),c=Math.round((o.h-Ct)/i0),h=s&&s.x*i.x>0,f=h&&s.host.kind==="escape"?t0(s):null;if(c>0&&(!h||f!==l||s.h<o.h))return e0(Qs.find(u=>u.tower===l&&u.index===c),!1);if(!h)return $a(i,{x:Math.sign(i.x)*6.26,z:5.35});if(f&&s.h>o.h){let u=e0(Qs.find(p=>p.tower===f&&p.index===c+1),!0);return c?u:$a(i,u)}return c?n:$a(i,n)}var bi=window.dcStartup,Go=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0||new URLSearchParams(location.search).get("touch")==="1",$h=new URLSearchParams(location.search).get("low")==="1",tr=Go||$h;async function Ii(i,t){if(bi.stopped())throw new Error("Startup interrupted");if(bi.status(i,t),await new Promise(e=>setTimeout(e,20)),bi.stopped())throw new Error("Startup interrupted")}var jh=i=>{let t=Math.min(1,Math.max(i,0));return t*t*(3-2*t)},nc=class{constructor(){$(this,"released",!1);$(this,"door",0);$(this,"height",0);$(this,"destination",0);$(this,"travel",0);$(this,"riding",!1);$(this,"opening",!1);$(this,"tunnel",0)}get linked(){return this.tunnel===1}get busy(){return this.travel>0}docked(t){return!this.busy&&this.height===t&&this.door===1}get barriers(){let t=Jf.filter(e=>!this.docked(e.bottom));return this.linked?t:t.concat(Zi)}action(t){if(t.climb||!t.grounded||this.busy)return"";let e=Zt(t)?-4.6:0;return e===-4.6&&!this.opening&&t.x<=-10&&t.x>=-12.35&&Math.abs(t.z-pe.z)<1.8?"Unlock tunnel":!Ks(t.z)||t.x>pe.front+2.35||t.y!==e?"":this.released?this.door<1?"":e!==this.height?"Call lift":t.x>pe.front-.72?"":e===0?"Ride to B1":"Ride to alley":"Unlock shutter"}hint(t){return!this.linked&&Ja(t)?this.opening?"Unlocking\u2026":"Locked \xB7 Release at B1":this.opening&&!this.linked?"Releasing both doors":!Ks(t.z)||t.x>pe.front+2.35||t.climb?"":this.busy?(this.riding?"":"Calling \xB7 ")+(this.destination===0?"\u2191 Service Alley":"\u2193 B1 \xB7 Utilities"):this.released&&this.door<1?"Opening shutter":this.docked(Zt(t)?-4.6:0)&&t.x>pe.front-.72?"Step into lift":""}use(t){let e=this.action(t);return e?(e==="Unlock shutter"?this.released=!0:e==="Unlock tunnel"?this.opening=!0:(this.riding=t.x<pe.front,this.destination=this.height===0?-4.6:0,this.travel=3.25),!0):!1}step(t,e){if(this.opening&&(this.tunnel=Math.min(1,this.tunnel+t/1.12)),!this.busy)return this.released&&(this.door=Math.min(1,this.door+t/.92)),!1;this.travel=Math.max(0,this.travel-t);let n=3.25-this.travel;this.door=1-jh(n/.6)+jh((n-2.65)/.6);let r=this.destination===0?-4.6:0;return this.height=r+(this.destination-r)*jh((n-.6)/2.05),this.riding&&(e.y=this.height,e.moving=0,e.vy=0,e.grounded=!0),this.busy?!1:(this.riding=!1,this.door=1,!0)}};var We=(i,t,e)=>Math.max(t,Math.min(e,i)),ys=[{kind:"car",x:14.03,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:21.33,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:26.02,z:11.63,w:2.15,d:4.7,h:1.5},{kind:"bin",x:-26.45,z:11.76,w:1.65,d:3.3,h:1.4},{kind:"bin",x:19.54,z:5.47,w:1.65,d:3.3,h:1.4},{kind:"truck",x:4.35,z:1.2,w:2.55,d:5.75,h:2.55},{kind:"wreck",x:-3.65,z:-8.6,w:2.2,d:4.9,h:1.52},{kind:"car",x:-5.1,z:8.6,w:2.15,d:4.7,h:1.5},{kind:"car",x:5,z:-20.8,w:2.15,d:4.7,h:1.5},{kind:"wreck",x:4.9,z:17.3,w:2.2,d:4.9,h:1.5},{kind:"truck",x:-4.9,z:-25,w:2.55,d:5.75,h:2.55},{kind:"divider",x:2.6,z:-10.4,w:4.2,d:.66,h:.86},{kind:"divider",x:-.5,z:-22.5,w:3.5,d:.66,h:.86},{kind:"divider",x:-.5,z:18.7,w:4,d:.66,h:.86},{kind:"bin",x:-8.94,z:-2.6,w:1.65,d:3.3,h:1.4},{kind:"bin",x:-19.48,z:-6,w:1.65,d:3.3,h:1.4}],_s=[[-7.12,15],[7.12,7.35],[-7.12,-2],[7.12,-10.1],[-7.12,-18.6],[7.12,-26]],Li=[...ys,..._s.map(([i,t])=>({x:i,z:t,w:.4,d:.4,h:8,kind:"pole"})),...$s.map(i=>({...i,kind:i.finish==="stairwell"?"stairwell":"wall"})),...ms];function je(i,t,e,n){return Math.abs(i-n.x)<n.w/2+e&&Math.abs(t-n.z)<n.d/2+e}var cm={crate:"Crate",bin:"Dumpster",counter:"Counter",desk:"Front desk",divider:"Barrier",sofa:"Sofa",table:"Table"},bs=Li.flatMap(i=>{let{x:t,z:e,w:n,d:r,kind:s}=i;function o(a,l,c,h){return{host:i,x:t,z:e+(a+l)*.5,w:n,d:l-a,h:c,label:h}}return s==="car"?[o(-r/2,-.87,.925,"Hood"),o(-.87,1.14,1.51,"Car roof"),o(1.14,r/2,.978,"Trunk")]:s==="truck"?[o(-r/2,-.89,2.63,"Van roof"),o(-.89,1.23,2.31,"Cab roof"),o(1.23,r/2,1.404,"Hood")]:[{...i,host:i,label:cm[s]??""}]}),er=[...[...Fo,...Lo,...Ro,...Po].map(i=>({...i,host:i,h:i.kind==="wall"?i.h:-4.6+i.h,label:i.kind==="crate"?"Crate":""})),...Co.flatMap(i=>{let t=i.side?-1:1;return[[-1.745,1.21,.978,"Trunk"],[-.135,2.01,1.51,"Car roof"],[1.61,1.48,.925,"Hood"]].map(([e,n,r,s])=>({host:i,x:i.x+t*Number(e),z:i.z,w:Number(n),d:i.d,h:-4.6+Number(r),label:String(s)}))})],lm=bs.filter(i=>i.label),Rn=1e-6;function Or(i,t,e,n,r){let s=(n.x-n.w/2-r-i.x)*t,o=(n.x+n.w/2+r-i.x)*t,a=(n.z-n.d/2-r-i.z)*e,l=(n.z+n.d/2+r-i.z)*e,c=Math.max(0,Math.min(s,o),Math.min(a,l));return c<=Math.min(Math.max(s,o),Math.max(a,l))?c:1/0}function qn(i,t,e,n=0){let r=1/(t.x-i.x||1e-9),s=1/(t.z-i.z||1e-9);if(Zt(i)||Zt(t)){if(Zt(i)!==Zt(t)){let o=Zt(i)?t:i,a=Zt(i)?i:t;return o.x>=26.85&&a.x>=Yt.edge&&ds(i.z,e)&&ds(t.z,e)}for(let o of er)if(!(o.label&&n<0&&o.h<=n)&&Or(i,r,s,o,e)<=1)return!1;return!0}if(Ze(i)||Ze(t)){for(let o of Za)if(o.h>n+1&&o.bottom<n+1&&Or(i,r,s,o,e)<=1)return!1;return!0}if(n>=Ct){for(let o of Fr)if(o.bottom<=n+1.42&&o.h>n&&Or(i,r,s,o,e)<=1)return!1;return!0}for(let o of n>0?bs:Li)if(o.h>n&&Or(i,r,s,o,e)<=1)return!1;return!0}function Wo(i,t,e=1/0){if(Zt(i)){let s;for(let o of er)o.label&&o.h<=e+Rn&&o.h>(s?.h??-4.6)&&je(i.x,i.z,t-Rn,o)&&(s=o);return s}let n=Wf(i);if(n)return n;if(Je(i))return s0(i.x);if(e>=Ct&&Number.isFinite(e)){let s=Nr({...i,y:e},t);if(s)return s}let r;for(let s of lm)s.h<=e+Rn&&s.h>(r?.h??0)&&je(i.x,i.z,t-Rn,s)&&(r=s);return r}function Br(i,t){return!i.label||i.h>t+Rn}function Xo(i,t,e,n,r,s=!1){if(i.x+t<pe.front+n&&Ks(i.z,n)&&s&&r?.docked(Zt(i)?-4.6:0)){i.x=Math.max(pe.back+n,i.x+t),i.z=We(i.z+e,pe.z-pe.half+n,pe.z+pe.half-n);return}if(Zt(i)){let a=zn(i);if(i.x=Math.max(pe.front+n,i.x+t),!r?.linked)for(let c of Zi)je(i.x,i.z,n-Rn,c)&&(i.x=c.x+Math.sign(i.x-c.x)*(c.w/2+n));if(i.x<Yt.edge&&ds(i.z,n)&&i.y>-1.7&&a>-1.7){(i.grounded||i.y<0)&&(i.y=0),p0(i,0,e,n);return}for(let c of er)Br(c,i.y)&&je(i.x,i.z,n-Rn,c)&&(i.x=c.x+Math.sign(i.x-c.x)*(c.w/2+n));i.z+=e;for(let c of er)Br(c,i.y)&&je(i.x,i.z,n-Rn,c)&&(i.z=c.z+Math.sign(i.z-c.z)*(c.d/2+n));if(!r?.linked)for(let c of Zi)je(i.x,i.z,n-Rn,c)&&(i.z=c.z+Math.sign(i.z-c.z)*(c.d/2+n));Nh(i,n,!0);let l=zn(i);(i.grounded&&i.y<=a+Rn||i.y<l)&&(i.y=l,i.vy=0,i.grounded=!0);return}if(Xf(i,t,e,n))return;let o=Je(i);if(o?(i.x+=t,i.z=We(i.z+e,X.north+n,X.south-n)):i.y>=Ct?u0(i,t,e,n):p0(i,t,e,n),o||Je(i)){let a=Vo(i.x);(i.grounded||i.y<=a)&&(i.y=a,i.vy=0,i.grounded=!0)}}function p0(i,t,e,n){let{north:r,east:s,west:o}=xe,a=i.x,l=i.z,c=()=>i.y>.36&&i.z>=Ft.bay&&i.x<-10&&Oo.some(f=>i.y+1.6>f.bottom&&je(i.x,i.z,n,f)),h=ds(i.z,n);i.x=We(i.x+t,o+n,h?s+.25:s-n),c()&&(i.x=a),i.y>1.56&&Math.abs(i.x)<10&&Math.abs(i.x)>un-n&&(i.x=Math.sign(i.x)*(un-n));for(let f of bs)Br(f,i.y)&&je(i.x,i.z,n-Rn,f)&&(i.x=f.x+(i.x>f.x?1:-1)*(f.w/2+n));if(i.x>s-n){i.z=We(i.z+e,Yt.top-Yt.half+n,Yt.top+Yt.half-n),i.x>=s&&i.grounded&&(i.y=zn(i));return}i.z=We(i.z+e,r+n,zo(i.x)-n),c()&&(i.z=l);for(let f of bs)Br(f,i.y)&&je(i.x,i.z,n-Rn,f)&&(i.z=f.z+(i.z>f.z?1:-1)*(f.d/2+n))}function qo(i,t,e,n=.32,r=.83,s=1.68){if(i.y>=Ct||Je(i)||Ze(i))return null;let o=Zt(i)?er:bs,a=Zt(i)?null:l0(i,t,e,r);if(a&&a.surface.h-i.y<=s)return a;let l=Math.hypot(t,e);if(l<.001)return null;t/=l,e/=l;let c=1/(t||1e-9),h=1/(e||1e-9),f,u=r;for(let d of o){if(!Br(d,i.y))continue;let b=Or(i,c,h,d,n-Rn);b<u&&(f=d,u=b)}if(!f?.label||f.h-i.y>s+Rn)return null;let p=f,m=(d,b,y)=>d+We(y-d,-Math.max(0,b/2-n-.055),Math.max(0,b/2-n-.055)),x=m(p.x,p.w,i.x+t*(u+n+.39)),g=m(p.z,p.d,i.z+e*(u+n+.39));if((x-i.x)*t+(g-i.z)*e<.48*Math.hypot(x-i.x,g-i.z)||!Zt(i)&&(x<xe.west+n||x>xe.east-n||g<xe.north+n||g>xe.south-n))return null;for(let d of o)if(!(d===p||!Br(d,i.y))&&Or(i,1/(x-i.x||1e-9),1/(g-i.z||1e-9),d,n-Rn)<=1)return null;return{x,z:g,surface:p}}function sc(i,t,e){i.climb={...t,from:{x:i.x,y:i.y,z:i.z},progress:0,duration:e},i.grounded=!1,i.vy=0}var ic=i=>{let t=We(i,0,1);return t*t*(3-2*t)};function Qh(i,t){let e=i.climb;e.progress=Math.min(1,e.progress+t/e.duration);let n=e.progress;if(e.leap){let r=ic(n);i.x=e.from.x+(e.x-e.from.x)*r,i.z=e.from.z+(e.z-e.from.z)*r,i.y=e.from.y+(e.surface.h-e.from.y)*ic(n/.79)+.34*Math.sin(n*Math.PI)}else if(e.ride)c0(i);else{let r=ic((n-.33)/.67);i.x=e.from.x+(e.x-e.from.x)*r,i.z=e.from.z+(e.z-e.from.z)*r,i.y=e.from.y+(e.surface.h-e.from.y)*ic(n/.72)+.064*Math.sin(n*Math.PI)}return n<1?!1:(i.y=e.surface.h,i.climb=null,i.grounded=!0,i.vy=0,!0)}function m0(i){if(i.x<pe.front+.4&&Ks(i.z))return zn(i)+2.64;if(Zt(i))return Math.min(2.81,zn(i)+3.59);let t=Ze(i);if(t)return t===5&&i.z>-12?7.24:10.96;let e=h0(i);if(e!==1/0)return e+Ke(i.x,i.y);if(i.x>9.5&&i.x<10.58&&(i.z>=X.storeNorth&&i.z<=X.storeSouth||i.z>=X.north&&i.z<=X.south))return 2.6;let n=Ri(i);if(n===4&&i.z>Ft.bay){let r=3.15;for(let s of Oo)je(i.x,i.z,.325,s)&&(r=Math.min(r,s.bottom+Ke(i.x,i.y)-.065));return r}return n===6?2.82:n===5||n===1?2.62:n!==0&&n!==7&&n!==3?2.76:n===0&&Math.abs(i.x)>7.33?2.98:30}function g0(i,t){return Math.max(.89,Math.min(t,m0(i)-Ke(i.x,i.y)-i.y))}function rc(i,t,e){let n=i.y;i.vy-=18*t,i.y+=i.vy*t;let s=Wo(i,e,n)?.h??zn(i),o=Math.max(s,m0(i)-1.58);i.y>o&&i.vy>0&&(i.y=Math.max(n,o),i.vy=0),i.grounded=i.y<=s,i.grounded&&(i.y=s,i.vy=0)}var $o=1/90,x0=24,jo=1.35,iu=3;function bn(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var Zo=.51,Jo=.153,_0=()=>({melee:!1,side:0,forward:0,sprint:!1,duck:!1,jump:!1,fire:!1,reload:!1,aim:!1});function oc(i){let t=i.climb?Math.sin(i.climb.progress*Math.PI):0;return i.scale*(1-.24*t-(i.y>1.1&&Ri(i)===6?.16:0))}var ac=(xe.east-xe.west)*2-1,v0=(Ft.back-xe.north)*2-1,nr=ac*v0,su=127,M0=94,kr=nr+su*M0,lc={x:xe.west+.5,z:xe.north+.5,w:ac,h:v0,start:0},Ko={x:pe.front,z:-23.5,w:su,h:M0,start:nr},Ji=Array.from({length:kr},(i,t)=>{let{x:e,z:n,w:r,start:s}=t<nr?lc:Ko;return{x:e+(t-s)%r*.5,z:n+Math.floor((t-s)/r)*.5,y:s?-4.6:0}}),S0=[...Do,...Fo],Vr=Ji.map((i,t)=>t<nr?i.z<zo(i.x)&&!Li.some(e=>je(i.x,i.z,.31,e)):zh(i,.31)&&!S0.some(e=>je(i.x,i.z,.31,e))),hm=Ji.map((i,t)=>t>=nr&&Zi.some(e=>je(i.x,i.z,.27,e))),eu=new Int16Array(kr*4).fill(-1);function cc(i,t){for(let e=i*4;e<i*4+4;e++)if(eu[e]===-1){eu[e]=t;return}throw new Error("Extra navigation edge")}for(let i=0;i<kr;i++)if(Vr[i]){let{start:t,w:e}=i<nr?lc:Ko;for(let n of[i-1,i-e])n<t||!Vr[n]||Math.abs(Ji[n].x-Ji[i].x)>.5||qn(Ji[i],Ji[n],.27)&&(cc(i,n),cc(n,i))}for(let i=-17;i<=-15.5;i+=.5){let t=(i-lc.z)*2*ac+ac-1,e=nr+(i-Ko.z)*2*su+(Yt.edge-Ko.x)*2;Vr[t]&&Vr[e]&&ds(i,.31)&&(cc(t,e),cc(e,t))}function tu(i){let t=Zt(i),e=t?Ko:lc,n=We(Math.round((i.x-e.x)*2),0,e.w-1),r=We(Math.round((i.z-e.z)*2),0,e.h-1),s=e.start+n+r*e.w;if(Vr[s])return s;let o=(t?Do:Li).some(c=>je(i.x,i.z,0,c)),a=1/0,l=-1;for(let c=Math.max(0,r-5);c<=Math.min(e.h-1,r+5);c++)for(let h=Math.max(0,n-5);h<=Math.min(e.w-1,n+5);h++){let f=e.start+c*e.w+h;if(!Vr[f])continue;let u=Ji[f],p=(i.x-u.x)**2+(i.z-u.z)**2;if(p<a){let m=p+(o||qn(i,u,0)?0:12);m<a&&(a=m,l=f)}}if(l<0)throw new Error("Position outside walkable map");return l}var nu=class{constructor(){$(this,"next",new Int16Array(kr));$(this,"queue",new Int16Array(kr));$(this,"cost",new Int16Array(kr));$(this,"linked",!1);$(this,"from",-1);$(this,"lastLower",!1);$(this,"lastX",1/0);$(this,"lastZ",1/0)}update(t){if(this.lastX===t.x&&this.lastZ===t.z&&this.lastLower===Zt(t))return;this.lastLower=Zt(t),this.lastX=t.x,this.lastZ=t.z;let e=tu(t);if(this.from===e)return;this.from=e,this.next.fill(-1),this.cost.fill(-1),this.next[e]=e,this.cost[e]=0,this.queue[0]=e;let n=1;for(let r=0;r<n;r++){let s=this.queue[r];for(let o=s*4;o<s*4+4;o++){let a=eu[o];if(a===-1)break;this.next[a]!==-1||!this.linked&&hm[a]||(this.next[a]=s,this.cost[a]=this.cost[s]+1,this.queue[n++]=a)}}}distance(t,e){return this.update(e),this.cost[tu(t)]*.5}target(t,e){if(!this.linked&&Io(t)!==Io(e)&&(e={x:-26.8,z:16,...Io(t)?{y:-4.6}:{}}),qn(t,e,.27))return e;this.update(e);let n=tu(t);for(let r=0;r<7;r++){let s=this.next[n];if(s<0||s===n||!qn(t,Ji[s],.26999))break;n=s}return Ji[n]}};function Yo(i,t,e,n,r,s){let o=(s.x-s.w/2-i.x)/(e||1e-9),a=(s.x+s.w/2-i.x)/(e||1e-9),l=(s.z-s.d/2-i.z)/(r||1e-9),c=(s.z+s.d/2-i.z)/(r||1e-9),h=s.bottom!==void 0&&s.bottom<0?.15:Ke(s.x),f=((s.bottom===void 0?0:s.bottom+h)-t)/(n||1e-9),u=(s.h+h-t)/(n||1e-9),p=Math.max(.01,Math.min(o,a),Math.min(l,c),Math.min(f,u));return p<=Math.min(Math.max(o,a),Math.max(l,c),Math.max(f,u))?p:1/0}var b0=bs.filter(i=>Math.abs(i.x)<6.1&&(i.label==="Car roof"||i.label==="Van roof")),y0=[...bs.filter(i=>i.host.kind!=="stairwell"),...Za,...ja,...Oo,...tc,...$f,...er.filter(i=>i.host.kind!=="wall").map(i=>({...i,bottom:-4.6}))],um=[{x:-26.3,z:11.7,y:-4.6},{x:-11.2,z:21.1,y:-4.6},{x:-25.8,z:20.6,y:-4.6},{x:-11.1,z:10.9,y:-4.6}],fm=[{x:11,z:-22.85},{x:25.75,z:-22.8},{x:11.02,z:9.72},{x:25.96,z:9.68}].map(i=>({...i,y:-4.6})),Hr=class{constructor(t=!1){$(this,"freight",new nc);$(this,"task","search");$(this,"notice",0);$(this,"holdRail",0);$(this,"p",{x:-.55,z:12,y:0,yaw:0,pitch:-.046,eye:1.59,vy:0,grounded:!0,hp:100,charge:x0,cool:0,reload:0,hurt:0,inv:0,aim:0,bob:0,moving:0,kick:0,flash:0,hit:0,critical:!1,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0});$(this,"mobs",[]);$(this,"flow",new nu);$(this,"rand",bn(606));$(this,"time",0);$(this,"kills",0);$(this,"wave",1);$(this,"pending",5);$(this,"delay",2.8);$(this,"spawnIn",0);$(this,"serial",0);$(this,"stepAt",2);$(this,"endless",!1);$(this,"mode","survival");$(this,"state","running");$(this,"effects",[]);t&&(this.mode="field",this.delay=0,this.pending=0,this.wave=0)}useFreight(){return this.state!=="running"||!this.freight.use(this.p)?!1:(this.effect(this.freight.busy?"motor":"unlock"),!0)}get capacity(){return this.task==="open"?36:x0}get objective(){return this.task==="open"?"Truck 04 open \xB7 36 charge":this.task==="carrying"?"Key found \xB7 Rear of Truck 04":"Truck 04 locked"}get atTruck(){let t=this.p;return!Zt(t)&&t.y<.7&&t.z<On.z&&Math.abs(t.x-On.x)<1.54&&On.z-t.z<1.94}checkKey(t){this.notice=Math.max(0,this.notice-t);let e=this.p;!e.grounded||e.climb||(this.task==="search"&&Math.abs(e.y-zr.y)<.08&&Math.hypot(e.x-zr.x,e.z-zr.z)<1.38?(this.task="carrying",this.effect("key"),this.notice=3.4):this.task==="carrying"&&this.atTruck&&(this.task="open",e.charge=this.capacity,e.reload=0,this.effect("unlock"),this.notice=3.4))}truckTest(){return this.task!=="carrying"||!this.relocate(0)?!1:(Object.assign(this.p,{x:On.x-1.16,z:On.z-4.16,yaw:Math.PI-.27,pitch:-.033}),!0)}get remaining(){return this.pending+this.mobs.filter(t=>t.hp>0).length}effect(t,e=this.p,n=0){this.effects.push({kind:t,x:e.x,y:n,z:e.z})}add(t,e,n=0){let r={x:t,z:e,y:n,vy:0,grounded:!0,climb:null,stagger:0,shoveX:0,shoveZ:0,id:++this.serial,yaw:Math.atan2(this.p.x-t,this.p.z-e),hp:90,walk:this.rand()*6.28,dead:0,bite:.7,wind:0,pain:0,pace:1.15+Math.min(1.65,this.wave*.21)+this.rand()*.57,scale:.94+this.rand()*.12};return this.mobs.push(r),r}spawn(){let t=this.p,e=Zt(t)?[...Vh,...fm,...um]:Vh;if(this.freight.riding)return!1;let n=e.filter(f=>this.wave!==1||Math.abs(t.x)>9.8||Math.abs(f.x)<10).filter(f=>Math.hypot(f.x-t.x,f.z-t.z)>(Io(t)&&!this.freight.linked?6.5:10)&&!this.mobs.some(u=>Math.hypot(u.x-f.x,u.z-f.z)<.8));if(!n.length)return!1;let r=Ze(t)?Rr:t.y>=Ct||t.climb?.ride?Kh(t)??Jh(t,b0):t,s=n.map(f=>({o:f,d:this.flow.distance(f,r)})).filter(f=>f.d>0).sort((f,u)=>f.d-u.d);if(!s.length)return!1;let o=s.filter(f=>f.d<Math.max(33,s[0].d+9)).map(f=>f.o),a=o.filter(f=>(f.x-t.x)*Math.sin(t.yaw)-(f.z-t.z)*Math.cos(t.yaw)>6),l=a.length&&(this.serial<3||this.rand()<.56)?a:o,c=l[Math.floor(this.rand()*l.length)],h=this.add(c.x,c.z,c.y);return this.effect("growl",h),!0}summon(){if(this.mode!=="field"||this.freight.riding||this.remaining>=12)return;let t=this.p;if(Ze(t)||t.y>=Ct||Je(t)||t.climb?.ride){this.spawn();return}if(Zt(t)){for(let e of[9,6,4,2]){let n={x:t.x+e*Math.sin(t.yaw),z:t.z-e*Math.cos(t.yaw),y:-4.6};if(n.x>pe.front+.32&&zh(n,.32)&&!this.freight.barriers.some(r=>Yo(t,t.y+1.55,n.x-t.x,0,n.z-t.z,r)<1)&&qn(t,n,.32)&&!S0.some(r=>je(n.x,n.z,.32,r))&&!this.mobs.some(r=>Math.hypot(n.x-r.x,n.z-r.z)<.72)){this.add(n.x,n.z,zn(n));return}}this.spawn();return}for(let e of[9,6,4,2]){let n=t.x+e*Math.sin(t.yaw),r=t.z-e*Math.cos(t.yaw);if(!Je({x:n,z:r})&&Math.abs(n)<xe.east-.4&&r>-30.5&&r<zo(n)-.4&&qn(t,{x:n,z:r},.37,t.y)&&!Li.some(s=>je(n,r,.32,s))&&!this.mobs.some(s=>Math.hypot(n-s.x,r-s.z)<.7)){this.add(n,r);return}}this.spawn()}relocate(t){if(this.mode!=="field"||!Number.isInteger(t)||!vn[t])return!1;this.freight.riding=!1,this.holdRail=0,this.notice=0;let{x:e,z:n,yaw:r}=vn[t].arrival??vn[t];return Object.assign(this.p,{x:e,z:n,yaw:r,y:0,vy:0,pitch:vn[t].arrival?.pitch??-.046,grounded:!0,hurt:0,kick:0,hit:0,flash:0,moving:0,aim:0,eye:1.59,cool:0,reload:0,charge:this.capacity,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0,critical:!1}),this.mobs.length=0,this.effects.length=0,!0}practice(){return this.relocate(0)?(Object.assign(this.p,{x:-3.39,z:8.7,yaw:-Math.PI/2,pitch:-.267}),this.add(-8.5,8.7),!0):!1}nextWave(){this.state="running",this.wave++,this.pending=Math.min(30,2+this.wave*3),this.delay=5,this.spawnIn=0,this.p.hp=100,this.p.charge=this.capacity,this.p.reload=0,this.effect("clear")}shoot(){let t=this.p;t.charge--,t.cool=.148,t.kick=1,t.flash=.075,this.effect("shot");let e=Math.sin(t.yaw)*Math.cos(t.pitch),n=-Math.cos(t.yaw)*Math.cos(t.pitch),r=Math.sin(t.pitch),s=t.y+t.eye+Ke(t.x,t.y),o=60,a,l=!1;for(let h of this.freight.barriers)o=Math.min(o,Yo(t,s,e,r,n,h));for(let h of y0)o=Math.min(o,Yo(t,s,e,r,n,h));for(let h of this.mobs)if(h.hp>0){let f=oc(h);for(let[u,p,m]of[[1.59,.224,.245],[1.09,.345,.49],[.47,.27,.5]]){let x=p*h.scale/(m*f),g=h.x-t.x,d=(u*f+h.y+Ke(h.x,h.y)-s)*x,b=h.z-t.z,y=e*e+r*r*x*x+n*n,M=g*e+d*r*x+b*n,v=M*M-y*(g*g+d*d+b*b-(p*h.scale)**2);if(v<0)continue;let T=(M-Math.sqrt(v))/y;T>0&&T<o&&(o=T,a=h,l=u>1.4)}}let c={x:t.x+e*o,z:t.z+n*o};a?(a.hp-=l?100:34,a.pain=.15,t.hit=.16,t.critical=l,a.hp<=0?(this.kills++,this.effect("kill",c,s+r*o)):this.effect("hit",c,s+r*o)):this.effect("impact",c,s+r*o)}climbTarget(){let t=this.p;if(!t.grounded||t.climb||t.swing>0)return null;let e=Yh(t,t.yaw);return e||(t.pitch>.79?null:qo(t,Math.sin(t.yaw),-Math.cos(t.yaw),.32,this.standing()?.label==="Hood"?1.15:.83))}standing(){let t=this.p;return t.grounded&&t.y>zn(t)+.01?Wo(t,.32,t.y):void 0}beginClimb(t){let e=this.p,n=t.surface.h-e.y;e.grab=0,sc(e,t,t.ride?.up?1.34:t.ride?1.14:.21+.166*n),this.effect("climb")}traverse(t,e){let n=this.p,r=!t.duck,o=(t.duck?2.2:t.aim?2.6:t.sprint&&!t.fire&&!n.swing?6.55:4.1)*e/Math.max(1,Math.hypot(t.side,t.forward)),a=Math.cos(n.yaw),l=Math.sin(n.yaw),c=(t.side*a+t.forward*l)*o,h=(t.side*l-t.forward*a)*o;this.holdRail&&(t.forward<.2||-a*this.holdRail<.56||Math.abs(t.side)>.35?this.holdRail=0:(c=0,h=0));let f=Math.hypot(c,h)>.002;if(!n.climb&&!n.swing&&n.grounded&&r&&!this.holdRail&&t.forward>.38){let u=Yh(n,n.yaw);u?.ride&&Math.abs(n.x-u.ride.ladder.x)<.42&&(n.z-u.ride.ladder.tower.z)*u.ride.ladder.dir>.79&&this.beginClimb(u)}if(t.jump&&n.grounded&&r&&!n.climb){let u=t.forward>=-.1?this.climbTarget():null;u&&(u.ride||!f||u.surface.h-n.y>1.02||["car","truck"].includes(u.surface.host.kind))?this.beginClimb(u):(n.vy=6.2,n.grounded=!1,n.grab=.54,n.altitude=n.y)}if(!n.climb&&f&&r&&!n.swing){if(n.grab>0&&t.forward>.15){let u=qo(n,c,h,.32,n.altitude>=2.25?.64:.27);u&&u.surface.h-n.altitude>1.02&&u.surface.h-n.altitude<=(u.surface.host.kind==="awning"?2.56:1.68)&&this.beginClimb(u)}else if(n.grounded&&n.y>zn(n)+.5){let u=this.standing();if(u?.host.kind==="car"||u?.host.kind==="truck"){let p=qo(n,c,h,.32,.06,.7);p&&p.surface.host===u.host&&this.beginClimb(p)}}}if(n.grab=Math.max(0,n.grab-e),n.climb){let u=n.climb,p=Math.floor(u.progress*6);Qh(n,e)?(this.holdRail=u.ride&&t.forward>.2?u.ride.ladder.dir:0,n.land=.72,this.effect("land")):u.ride&&Math.floor(u.progress*6)!==p&&this.effect("rung"),n.moving*=Math.exp(-14*e)}else{let u=n.vy,p=n.x,m=n.z;rc(n,e,.32),n.grounded&&(n.grab=0,u<-3.1&&(n.land=Math.min(1,-u*.12),this.effect("land"))),Xo(n,c,h,.32,this.freight,!0);let x=Math.hypot(n.x-p,n.z-m);n.bob+=x*3.5,n.moving+=((n.grounded?Math.min(1,x/e*.22):0)-n.moving)*e*13,n.grounded&&n.bob>this.stepAt&&(this.stepAt=n.bob+Math.PI,this.effect("step"))}n.eye=g0(n,n.eye+((t.duck?1.04:1.59)-n.eye)*e*14)}strike(){let t=this.p,e=Math.sin(t.yaw),n=Math.cos(t.yaw),r=1/0,s;for(let l of this.mobs){if(l.hp<=0)continue;let c=l.x-t.x,h=l.z-t.z,f=Math.hypot(c,h),u=l.y+Ke(l.x,l.y)-t.y-Ke(t.x,t.y),p=(e*c-n*h)/Math.max(.001,f);if(f>1.83||p<.59||Math.abs(u)>1.65||Math.hypot(f,u*.72)>1.94)continue;let m=u+1.32*oc(l)-t.eye;if(Math.abs(Math.atan2(m,f)-t.pitch)>1.16)continue;let x=f+(.98-p)*.86;if(x>=r)continue;let g=t.y+Ke(t.x,t.y)+t.eye;this.freight.barriers.some(d=>Yo(t,g,c,m,h,d)<.98)||y0.some(d=>Yo(t,g,c,m,h,d)<.98)||(s=l,r=x)}if(!s)return;let o=s;o.hp-=50,o.wind=0,o.bite=Math.max(.67,o.bite),o.pain=.15,o.stagger=.35;let a=Math.max(.01,Math.hypot(o.x-t.x,o.z-t.z));o.shoveX=(o.x-t.x)/a*3.95,o.shoveZ=(o.z-t.z)/a*3.95,t.hit=.175,t.impact=.13,t.critical=!1,o.hp<=0&&this.kills++,this.effect(o.hp<=0?"finish":"strike",o,o.y+Ke(o.x,o.y)+1.34)}actions(t,e){let n=this.p;if(t.melee?n.punchQueue=.135:n.punchQueue=Math.max(0,n.punchQueue-e),!n.climb){if(!n.swing&&n.punchQueue>0&&(n.swing=Zo,n.punchQueue=0,this.effect("swing")),n.swing>0){let r=n.swing;n.swing=Math.max(0,n.swing-e),r>Zo-Jo&&n.swing<=Zo-Jo&&this.strike();return}n.reload>0?(n.reload=Math.max(0,n.reload-e),n.reload||(n.charge=this.capacity,this.effect("ready"))):t.reload&&n.charge<this.capacity||!n.charge&&!n.cool?(n.reload=jo,this.effect("reload")):t.fire&&!n.cool&&this.shoot()}}tick(t,e=$o){if(this.state!=="running")return;this.time+=e;let n=this.p;for(let s of["cool","hurt","inv","hit","flash","impact"])n[s]=Math.max(0,n[s]-e);n.kick*=Math.exp(-e*19),n.land*=Math.exp(-15*e),this.freight.step(e,n)&&this.effect("key"),this.freight.linked!==this.flow.linked&&(this.flow.linked=this.freight.linked,this.flow.from=-1,this.flow.lastX=1/0),this.freight.riding||this.traverse(t,e),this.checkKey(e),this.actions(t,e),n.aim+=((t.aim&&!n.reload&&!n.swing&&!n.climb?1:0)-n.aim)*e*15,this.delay>0?(this.delay=Math.max(0,this.delay-e),this.delay||this.effect("wave")):this.pending&&(this.spawnIn-=e)<=0&&this.mobs.length<14&&this.spawn()&&(this.pending--,this.spawnIn=Math.max(.42,1.35-this.wave*.13));let r=n.climb?.surface??(n.y>zn(n)+.15?Wo(n,.32,n.y):void 0);for(let s of this.mobs){if(s.hp<=0){if(s.climb){let y=s.climb;s.y<y.surface.h&&(s.x=y.from.x,s.z=y.from.z),s.climb=null}s.grounded||rc(s,e,.27),s.stagger=0,s.pain=0,s.dead+=e;continue}if(s.pain=Math.max(0,s.pain-e),s.stagger=Math.max(0,s.stagger-e),s.climb){!s.stagger&&Qh(s,e)&&(s.bite=.34);continue}if((s.y!==0||Zt(s))&&rc(s,e,.27),s.stagger>0){Xo(s,s.shoveX*e,s.shoveZ*e,.27,this.freight);let y=Math.exp(-9*e);s.shoveX*=y,s.shoveZ*=y;continue}let o=Math.hypot(s.x-n.x,s.z-n.z),a=Math.max(n.y,s.y),l=!this.freight.riding&&Math.abs(s.y-n.y)<1.09,c=Ze(s),h=Ze(n)&&!c,f=c||h&&!Zt(s)&&s.y<1.2&&Math.abs(s.x-Rr.x)<.58&&s.z<-12&&s.z>=-13.9,u=f?qf(s,n):h&&s.y<Ct&&!Je(s)?Rr:Je(n)||Je(s)||n.y>=Ct||s.y>=Ct||n.climb?.ride?d0(s,n,b0):null;if(u?.board&&s.grounded&&!s.wind&&Math.hypot(s.x-u.x,s.z-u.z)<.54&&Math.abs(s.y-u.fromY)<.08){let y=u.board;s.yaw=y.ride?y.ride.ladder.dir>0?0:Math.PI:Math.atan2(y.x-s.x,y.z-s.z),sc(s,y,y.ride?1.95:y.leap?1.09:1.38),this.effect("scramble",s);continue}let p=!u&&r&&s.y>zn(s)&&Wo(s,.27,s.y)?.host===r.host;if(!u&&r&&!s.wind&&s.grounded&&(p||r.h>s.y+.03)&&Zt(s)===Zt(n)&&je(s.x,s.z,.95,r.host)){let y=qo(s,n.x-s.x,n.z-s.z,.27,.65,2.68);if(y&&y.surface.host===r.host){s.yaw=Math.atan2(n.x-s.x,n.z-s.z),sc(s,y,.58+.34*(y.surface.h-s.y)),this.effect("scramble",s);continue}}let m=u?f||Je(s)||s.y>=Ct||s.y>0&&qn(s,u,.26999,s.y)?u:this.flow.target(s,u):p||s.y>zn(s)&&qn(s,n,.26999,s.y)?n:this.flow.target(s,n),x=Math.atan2(m.x-s.x,m.z-s.z);if(s.yaw+=Math.atan2(Math.sin(x-s.yaw),Math.cos(x-s.yaw))*e*11,s.bite-=e,s.wind>0){if(s.wind=Math.max(0,s.wind-e),s.wind===0&&o<1.6&&n.inv===0&&l&&qn(s,n,0,a)&&this.mode==="survival"&&(n.hp=Math.max(0,n.hp-20),n.hurt=.52,n.inv=.64,this.effect("hurt",s),!n.hp)){this.state="lost";return}}else o<1.28&&s.bite<=0&&l&&qn(s,n,0,a)&&(s.bite=1.45,s.wind=.34,this.effect("growl",s));let g=(s.pain>0?.18:s.wind?.35:1)*s.pace,d=0,b=0;(o>1.06||m!==n)&&(d=g*Math.sin(x),b=g*Math.cos(x),s.walk+=g*e*4.3);for(let y of this.mobs)if(y.hp>0&&y!==s&&Math.abs(y.y-s.y)<.8&&!u?.board){let M=s.x-y.x,v=s.z-y.z,T=Math.hypot(M,v);T<.75&&T>0&&(d+=M/T*(.75-T)*4,b+=v/T*(.75-T)*4)}if(Xo(s,d*e,b*e,.27,this.freight),o<.73&&l&&qn(s,n,0,a)){let y=Math.atan2(n.x-s.x,n.z-s.z);Xo(s,-Math.sin(y)*(.73-o),-Math.cos(y)*(.73-o),.27,this.freight)}}this.mobs=this.mobs.filter(s=>s.dead<2.4),!this.remaining&&this.mode==="survival"&&(this.wave===iu&&!this.endless?(this.state="won",this.effect("clear")):this.nextWave())}};var dm=[[-3,4],[-14.22,2],[-14.27,-12],[-23,-3.2],[-14.25,16],[14.25,-3],[19.47,-17],[22.74,8],[14.25,11]];function w0(i,t,e,n,r="search",s=!1){let o=i.getContext("2d"),a=xe.east-xe.west,l=Ft.back-xe.north,c=xe.south-xe.north;i.width=(a+4)*20,i.height=(l+4)*20,o.setTransform(20,0,0,20,i.width/2,(-xe.north+2)*20);function h(x,g,d,b,y,M){o.fillStyle=y,o.fillRect(x-d/2,g-b/2,d,b),M&&(o.lineWidth=.09,o.strokeStyle=M,o.strokeRect(x-d/2,g-b/2,d,b))}function f(x,g,d,b){o.beginPath(),o.arc(x,g,d,0,2*Math.PI),o.fillStyle=b,o.fill()}let u=Zt(t),p=[];if(u){let E=function(S){o.beginPath(),o.moveTo(M,v-T),o.arc(y,d.z,xi,-Math.PI/2,0),o.arc(y,b.z,xi,0,Math.PI/2),o.lineTo(Ne.east,_+T),S?o.lineTo(Ne.east,b.z):o.moveTo(Ne.east,b.z),o.lineTo(y,b.z),o.lineTo(y,d.z),o.lineTo(M,d.z)};var m=E;let x=Math.min(i.width/74,i.height/54),g=2;o.setTransform(x,0,0,x,i.width/2-g*x,i.height/2);for(let S of Lr)h(S.x,S.z,S.w,S.d,S.x<-10?"#564735":"#385057");for(let S of No)h(S.x,S.z,S.w,S.d,"#c6cfc8");h(-29.4,pe.z,3.8,3.2,"#97723e","#ffce7e"),h((Ne.east+Ne.west)/2,Yt.end,Ne.east-Ne.west,Ne.south-Ne.north,"#2c3e46");for(let{x:S,z:w}of Pr)h(S,w,5.1,2.66,w<Yt.end?"#234f61":"#624132","#b6bab0");let[d,b]=Ir,{inside:y,edge:M,top:v,half:T,end:_}=Yt;E(!0),o.fillStyle="#556769",o.fill(),E(!1),o.strokeStyle="#c6cfc8",o.lineWidth=.2,o.stroke();for(let S of Uo)h(S.x,S.z,S.w,S.d,"#c6cfc8");for(let S of Do)h(S.x,S.z,S.w,S.d,S.kind==="crate"?"#926b40":S.kind==="car"?"#18272c":"#d4aa49","#c3b08d");o.font="bold 2.45px sans-serif",o.textBaseline="middle",o.textAlign="center",o.fillStyle="#aaddeb",o.fillText("P2",18.5,-26),o.fillText("\u2191 P1",30.5,-20),o.fillText("\u2191 N",-29,-21),o.fillStyle="#ffce87",o.fillText("B1  \xB7  STORAGE",-19,6.4),o.fillText("LIFT",-29.4,12),o.fillStyle=s?"#8bf4d3":"#ff9070";for(let S of Zi)h(S.x,S.z,.68,3,s?"#8bf4d3":"#ff684a");o.font="bold 2.04px sans-serif",o.fillText(s?"TUNNEL OPEN":"LOCKED",2.8,-10.7),i.onclick=n?S=>{let w=i.getBoundingClientRect(),R=g+((S.clientX-w.x)/w.width-.5)*i.width/x,L=((S.clientY-w.y)/w.height-.5)*i.height/x;Math.hypot(R-29.3,L+18)<2.4&&n(6)}:null}else{h(0,-4.5,a,c,"#34444a","#9eaeac"),h(0,-4.5,12.8,c,"#253136");for(let d=-29;d<22;d+=4)h(0,d,.126,1.93,"#869596");for(let d=-25;d<=25;d+=5)h(d,-4.5,.043,c,"#a0bec123");for(let d=-30;d<=20;d+=5)h(0,d,a,.043,"#a0bec123");for(let d of ps){let{side:b,z:y,size:M}=d,v=Ri({x:b*14.25,z:y});h(b*14.25,y,8.5,["hotel","garage","diner"].includes(d.id)?13.83:M,vn[v].color+(v===e?"71":"2c"));for(let T of d.id==="garage"?[10]:[10,18.5])h(T*b,y,.32,M,vn[v].color)}h(Ft.x,17.5,8.5,17,"#364349");for(let[d,b]of[[9.05,Ft.parts],[Ft.bay,Ft.back]])h(Ft.x,(d+b)/2,8.5,b-d,vn[4].color+(e===4?"66":"2b"));h(Ft.x,Ft.carZ,2.15,4.6,"#925f3e","#efac65"),h(Ft.x,Ft.carZ,1.88,2.25,"#2a3c47");let x=vn[8].color;for(let[d,b]of[[X.storeNorth,X.storeSouth],[X.north,X.south]])h(14.25,(d+b)/2,8.5,b-d,x+(e===8?"66":"2c")),h(10,(d+b)/2,.32,b-d,x);for(let d=0;d<8;d++)h(X.start+d*(X.end-X.start)/8,hn,.2,2.82,"#adcbbe");for(let d of $s)h(d.x,d.z,d.w,d.d,"#121c21","#627075");let g=Ze({...t,y:t.y??0});if(g>=5){h(-14.35,-9.54,7.83,8.69,"#753e40","#e2b483"),g!==7?h(-11.48,-8.06,1.85,5.58,"#224548","#efce91"):h(-13.3,-11.72,5.14,.39,"#ff784a");for(let d=0;d<7;d++)h(-17.13,-11.4+d*.69,1.83,.31,"#e9bf87")}h(-14.39,-17.95,7.67,1.69,"#884745");for(let d of[-17.05,-14.25,-11.59])for(let b=0;b<5;b++)h(d,-16.81+b*.637,d===-14.25?2.89:1.89,.32,"#d6ac7c");for(let d of[...ys,...ms])h(d.x,d.z,d.w,d.d,"#152125","#8a9390");for(let[d,b]of _s)f(d,b,.247,"#a6a28f");if(h(On.x,1.2,2.38,5.47,r==="open"?"#3a9b84":"#ba8a37","#fff0cb"),o.fillStyle="#141d23",o.font="bold 1.49px sans-serif",o.textAlign="center",o.fillText("04",On.x,1.61),o.fillStyle="#b6bfbe",o.textAlign="center",o.textBaseline="middle",o.font="bold 1.5px sans-serif",o.fillText("N",-23.25,-23.17),o.beginPath(),o.moveTo(-23.25,-29.32),o.lineTo(-22.23,-25.01),o.lineTo(-23.25,-25.67),o.lineTo(-24.27,-25.01),o.closePath(),o.fill(),o.font="bold 1.97px sans-serif",h(-27.12,16,.75,3.2,"#ffd386"),h(27.12,Yt.top,.64,2.75,"#ffd386"),p=dm.map(([d,b],y)=>{let M=vn[y].color;return Math.hypot(d-t.x,b-t.z)<3.09&&(y===0||y===3||y===7?b+=t.z>b?-4:4:d+=t.x>=d?-2.64:2.64),y===e&&f(d,b,2.02,"#fff9e3"),f(d,b,1.82,"#0a1015"),f(d,b,1.58,M),o.fillStyle="#11171a",o.fillText(String(y+1),d,b+.073),{x:d,z:b}}),r==="carrying"){let d=On.x,b=On.z-1.55;f(d,b,1.47,"#141a1c"),o.lineWidth=.18,o.strokeStyle="#ffcf60",o.beginPath(),o.arc(d-.49,b-.45,.47,0,Math.PI*2),o.moveTo(d-.16,b-.12),o.lineTo(d+.71,b+.75),o.lineTo(d+.98,b+.49),o.stroke()}}o.save(),o.translate(t.x,t.z),o.rotate(t.yaw),u&&o.scale(.93,.93),o.beginPath(),o.moveTo(0,0),o.arc(0,0,6,-2.16,-.98),o.closePath(),o.fillStyle="#ff6a2942",o.fill(),o.beginPath(),o.moveTo(0,-1.79),o.lineTo(1.21,1.25),o.lineTo(0,.73),o.lineTo(-1.21,1.25),o.closePath(),o.lineWidth=.29,o.strokeStyle="#fff5dc",o.stroke(),o.fillStyle="#ff5d21",o.fill(),o.restore(),u||(i.onclick=n?x=>{let g=i.getBoundingClientRect(),d=(x.clientX-g.left)/g.width*(a+4)-a/2-2,b=(x.clientY-g.top)/g.height*(l+4)+xe.north-2,y=p.findIndex(M=>Math.hypot(M.x-d,M.z-b)<2.51);y!==-1&&n(y)}:null)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var q0=0,Uu=1,Y0=2;var Nu=1,Z0=2,Ni=3,ns=0,yn=1,Fi=2,rs=0,is=1,gr=2,Fu=3,zu=4,J0=5,Ps=100,K0=101,$0=102,j0=103,Q0=104,td=200,ed=201,nd=202,id=203,Ic=204,Lc=205,sd=206,rd=207,od=208,ad=209,cd=210,ld=211,hd=212,ud=213,fd=214,ol=0,al=1,cl=2,cr=3,ll=4,hl=5,ul=6,fl=7,Ou=0,dd=1,pd=2,os=0,md=1,gd=2,xd=3,bd=4,yd=5,_d=6,vd=7;var Bu=300,xr=301,br=302,dl=303,pl=304,wa=306,no=1e3,Cs=1001,Dc=1002,Bn=1003,Md=1004;var Ta=1005;var Kn=1006,ml=1007;var zi=1008;var Oi=1009,ku=1010,Vu=1011,lo=1012,gl=1013,Os=1014,Bi=1015,ho=1016,xl=1017,bl=1018,uo=1020,Hu=35902,Gu=35899,Wu=1021,Xu=1022,ci=1023,io=1026,fo=1027,qu=1028,yl=1029,Yu=1030,_l=1031;var vl=1033,Ea=33776,Aa=33777,Ca=33778,Ra=33779,Ml=35840,Sl=35841,wl=35842,Tl=35843,El=36196,Al=37492,Cl=37496,Rl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Ul=37813,Nl=37814,Fl=37815,zl=37816,Ol=37817,Bl=37818,kl=37819,Vl=37820,Hl=37821,Gl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Zl=36285,Jl=36286;var sa=2300,Uc=2301,Pc=2302,Ru=2400,Pu=2401,Iu=2402;var Sd=3200,wd=3201;var Td=0,Ed=1,as="",Jn="srgb",lr="srgb-linear",ra="linear",me="srgb";var ar=7680;var Lu=519,Ad=512,Cd=513,Rd=514,Zu=515,Pd=516,Id=517,Ld=518,Dd=519,Nc=35044,Ju=35048;var Ku="300 es",Mi=2e3,oa=2001;var ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ru=Math.PI/180,Fc=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function pm(i,t){return(i%t+t)%t}function ou(i,t,e){return(1-e)*i+e*t}function Ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ie=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Si=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],f=n[r+3],u=s[o+0],p=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==u||c!==p||h!==m){let g=1-a,d=l*u+c*p+h*m+f*x,b=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let v=Math.sqrt(y),T=Math.atan2(v,d*b);g=Math.sin(g*T)/v,a=Math.sin(a*T)/v}let M=a*b;if(l=l*g+u*M,c=c*g+p*M,h=h*g+m*M,f=f*g+x*M,g===1-a){let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],f=s[o],u=s[o+1],p=s[o+2],m=s[o+3];return t[e]=a*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-a*p,t[e+2]=c*m+h*p+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),f=a(s/2),u=l(n/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(T0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(T0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),h=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return au.copy(this).projectOnVector(t),this.sub(au)}reflect(t){return this.sub(au.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new F,T0=new Si,Gt=class i{constructor(t,e,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],x=r[0],g=r[3],d=r[6],b=r[1],y=r[4],M=r[7],v=r[2],T=r[5],_=r[8];return s[0]=o*x+a*b+l*v,s[3]=o*g+a*y+l*T,s[6]=o*d+a*M+l*_,s[1]=c*x+h*b+f*v,s[4]=c*g+h*y+f*T,s[7]=c*d+h*M+f*_,s[2]=u*x+p*b+m*v,s[5]=u*g+p*y+m*T,s[8]=u*d+p*M+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*s,p=c*s-o*l,m=e*f+n*u+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(r*c-h*n)*x,t[2]=(a*n-r*o)*x,t[3]=u*x,t[4]=(h*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cu.makeScale(t,e)),this}rotate(t){return this.premultiply(cu.makeRotation(-t)),this}translate(t,e){return this.premultiply(cu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cu=new Gt;function $u(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){let i=aa("canvas");return i.style.display="block",i}var E0={};function so(i){i in E0||(E0[i]=!0,console.warn(i))}function Nd(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var A0=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C0=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===me&&(r.r=es(r.r),r.g=es(r.g),r.b=es(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(r.r=eo(r.r),r.g=eo(r.g),r.b=eo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===as?ra:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:t,whitePoint:n,transfer:ra,toXYZ:A0,fromXYZ:C0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:A0,fromXYZ:C0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),i}var re=mm();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,zc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gr===void 0&&(Gr=aa("canvas")),Gr.width=t.width,Gr.height=t.height;let r=Gr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=es(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gm=0,ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(lu(r[o].image)):s.push(lu(r[o]))}else s=lu(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function lu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xm=0,hu=new F,In=class i extends ss{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cs,r=Cs,s=Kn,o=zi,a=ci,l=Oi,c=i.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Rs(),this.name="",this.source=new ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case no:t.x=t.x-Math.floor(t.x);break;case Cs:t.x=t.x<0?0:1;break;case Dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case no:t.y=t.y-Math.floor(t.y);break;case Cs:t.y=t.y<0?0:1;break;case Dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Bu;In.DEFAULT_ANISOTROPY=1;var ke=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(p+1)/2,v=(d+1)/2,T=(h+u)/4,_=(f+x)/4,E=(m+g)/4;return y>M&&y>v?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=T/n,s=_/n):M>v?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=T/r,s=E/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=_/s,r=E/s),this.set(n,r,s,e),this}let b=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(f-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oc=class extends ss{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new In(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ro(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Oc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ca=class extends In{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bc=class extends In{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(s,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hc.copy(n.boundingBox)),hc.applyMatrix4(t.matrixWorld),this.union(hc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qo),uc.subVectors(this.max,Qo),Wr.subVectors(t.a,Qo),Xr.subVectors(t.b,Qo),qr.subVectors(t.c,Qo),vs.subVectors(Xr,Wr),Ms.subVectors(qr,Xr),ir.subVectors(Wr,qr);let e=[0,-vs.z,vs.y,0,-Ms.z,Ms.y,0,-ir.z,ir.y,vs.z,0,-vs.x,Ms.z,0,-Ms.x,ir.z,0,-ir.x,-vs.y,vs.x,0,-Ms.y,Ms.x,0,-ir.y,ir.x,0];return!uu(e,Wr,Xr,qr,uc)||(e=[1,0,0,0,1,0,0,0,1],!uu(e,Wr,Xr,qr,uc))?!1:(fc.crossVectors(vs,Ms),e=[fc.x,fc.y,fc.z],uu(e,Wr,Xr,qr,uc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new F,new F,new F,new F,new F,new F,new F,new F],yi=new F,hc=new Is,Wr=new F,Xr=new F,qr=new F,vs=new F,Ms=new F,ir=new F,Qo=new F,uc=new F,fc=new F,sr=new F;function uu(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){sr.fromArray(i,s);let a=r.x*Math.abs(sr.x)+r.y*Math.abs(sr.y)+r.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var bm=new Is,ta=new F,fu=new F,hr=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bm.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ta,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(fu)),this.expandByPoint(ta.copy(t.center).sub(fu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$i=new F,du=new F,dc=new F,Ss=new F,pu=new F,pc=new F,mu=new F,la=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){du.copy(t).add(e).multiplyScalar(.5),dc.copy(e).sub(t).normalize(),Ss.copy(this.origin).sub(du);let s=t.distanceTo(e)*.5,o=-this.direction.dot(dc),a=Ss.dot(this.direction),l=-Ss.dot(dc),c=Ss.lengthSq(),h=Math.abs(1-o*o),f,u,p,m;if(h>0)if(f=o*l-a,u=o*a-l,m=s*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(du).addScaledVector(dc,u),p}intersectSphere(t,e){$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),r=$i.dot($i)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,r,s){pu.subVectors(e,t),pc.subVectors(n,t),mu.crossVectors(pu,pc);let o=this.direction.dot(mu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ss.subVectors(this.origin,t);let l=a*this.direction.dot(pc.crossVectors(Ss,pc));if(l<0)return null;let c=a*this.direction.dot(pu.cross(Ss));if(c<0||l+c>o)return null;let h=-a*Ss.dot(mu);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class i{constructor(t,e,n,r,s,o,a,l,c,h,f,u,p,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,h,f,u,p,m,x,g)}set(t,e,n,r,s,o,a,l,c,h,f,u,p,m,x,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Yr.setFromMatrixColumn(t,0).length(),s=1/Yr.setFromMatrixColumn(t,1).length(),o=1/Yr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=o*h,p=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,x=c*f;e[0]=u+x*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=m*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,p=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ym,t,_m)}lookAt(t,e,n){let r=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),ws.crossVectors(n,Yn),ws.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),ws.crossVectors(n,Yn)),ws.normalize(),mc.crossVectors(Yn,ws),r[0]=ws.x,r[4]=mc.x,r[8]=Yn.x,r[1]=ws.y,r[5]=mc.y,r[9]=Yn.y,r[2]=ws.z,r[6]=mc.z,r[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],x=n[6],g=n[10],d=n[14],b=n[3],y=n[7],M=n[11],v=n[15],T=r[0],_=r[4],E=r[8],S=r[12],w=r[1],R=r[5],L=r[9],D=r[13],N=r[2],H=r[6],V=r[10],j=r[14],W=r[3],ot=r[7],ft=r[11],xt=r[15];return s[0]=o*T+a*w+l*N+c*W,s[4]=o*_+a*R+l*H+c*ot,s[8]=o*E+a*L+l*V+c*ft,s[12]=o*S+a*D+l*j+c*xt,s[1]=h*T+f*w+u*N+p*W,s[5]=h*_+f*R+u*H+p*ot,s[9]=h*E+f*L+u*V+p*ft,s[13]=h*S+f*D+u*j+p*xt,s[2]=m*T+x*w+g*N+d*W,s[6]=m*_+x*R+g*H+d*ot,s[10]=m*E+x*L+g*V+d*ft,s[14]=m*S+x*D+g*j+d*xt,s[3]=b*T+y*w+M*N+v*W,s[7]=b*_+y*R+M*H+v*ot,s[11]=b*E+y*L+M*V+v*ft,s[15]=b*S+y*D+M*j+v*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],x=t[7],g=t[11],d=t[15];return m*(+s*l*f-r*c*f-s*a*u+n*c*u+r*a*p-n*l*p)+x*(+e*l*p-e*c*u+s*o*u-r*o*p+r*c*h-s*l*h)+g*(+e*c*f-e*a*p-s*o*f+n*o*p+s*a*h-n*c*h)+d*(-r*a*h-e*l*f+e*a*u+r*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],x=t[13],g=t[14],d=t[15],b=f*g*c-x*u*c+x*l*p-a*g*p-f*l*d+a*u*d,y=m*u*c-h*g*c-m*l*p+o*g*p+h*l*d-o*u*d,M=h*x*c-m*f*c+m*a*p-o*x*p-h*a*d+o*f*d,v=m*f*l-h*x*l-m*a*u+o*x*u+h*a*g-o*f*g,T=e*b+n*y+r*M+s*v;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/T;return t[0]=b*_,t[1]=(x*u*s-f*g*s-x*r*p+n*g*p+f*r*d-n*u*d)*_,t[2]=(a*g*s-x*l*s+x*r*c-n*g*c-a*r*d+n*l*d)*_,t[3]=(f*l*s-a*u*s-f*r*c+n*u*c+a*r*p-n*l*p)*_,t[4]=y*_,t[5]=(h*g*s-m*u*s+m*r*p-e*g*p-h*r*d+e*u*d)*_,t[6]=(m*l*s-o*g*s-m*r*c+e*g*c+o*r*d-e*l*d)*_,t[7]=(o*u*s-h*l*s+h*r*c-e*u*c-o*r*p+e*l*p)*_,t[8]=M*_,t[9]=(m*f*s-h*x*s-m*n*p+e*x*p+h*n*d-e*f*d)*_,t[10]=(o*x*s-m*a*s+m*n*c-e*x*c-o*n*d+e*a*d)*_,t[11]=(h*a*s-o*f*s-h*n*c+e*f*c+o*n*p-e*a*p)*_,t[12]=v*_,t[13]=(h*x*r-m*f*r+m*n*u-e*x*u-h*n*g+e*f*g)*_,t[14]=(m*a*r-o*x*r-m*n*l+e*x*l+o*n*g-e*a*g)*_,t[15]=(o*f*r-h*a*r+h*n*l-e*f*l-o*n*u+e*a*u)*_,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,f=a+a,u=s*c,p=s*h,m=s*f,x=o*h,g=o*f,d=a*f,b=l*c,y=l*h,M=l*f,v=n.x,T=n.y,_=n.z;return r[0]=(1-(x+d))*v,r[1]=(p+M)*v,r[2]=(m-y)*v,r[3]=0,r[4]=(p-M)*T,r[5]=(1-(u+d))*T,r[6]=(g+b)*T,r[7]=0,r[8]=(m+y)*_,r[9]=(g-b)*_,r[10]=(1-(u+x))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Yr.set(r[0],r[1],r[2]).length(),o=Yr.set(r[4],r[5],r[6]).length(),a=Yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],_i.copy(this);let c=1/s,h=1/o,f=1/a;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=f,_i.elements[9]*=f,_i.elements[10]*=f,e.setFromRotationMatrix(_i),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Mi,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(n-r),u=(e+t)/(e-t),p=(n+r)/(n-r),m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===Mi)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===oa)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Mi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-r),u=-(e+t)/(e-t),p=-(n+r)/(n-r),m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===Mi)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===oa)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Yr=new F,_i=new Pe,ym=new F(0,0,0),_m=new F(1,1,1),ws=new F,mc=new F,Yn=new F,R0=new Pe,P0=new Si,ai=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return R0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(R0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return P0.setFromEuler(this),this.setFromQuaternion(P0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vm=0,I0=new F,Zr=new Si,ji=new Pe,gc=new F,ea=new F,Mm=new F,Sm=new Si,L0=new F(1,0,0),D0=new F(0,1,0),U0=new F(0,0,1),N0={type:"added"},wm={type:"removed"},Jr={type:"childadded",child:null},gu={type:"childremoved",child:null},$n=class i extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new ai,n=new Si,r=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Gt}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.premultiply(Zr),this}rotateX(t){return this.rotateOnAxis(L0,t)}rotateY(t){return this.rotateOnAxis(D0,t)}rotateZ(t){return this.rotateOnAxis(U0,t)}translateOnAxis(t,e){return I0.copy(t).applyQuaternion(this.quaternion),this.position.add(I0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(L0,t)}translateY(t){return this.translateOnAxis(D0,t)}translateZ(t){return this.translateOnAxis(U0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gc.copy(t):gc.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ea,gc,this.up):ji.lookAt(gc,ea,this.up),this.quaternion.setFromRotationMatrix(ji),r&&(ji.extractRotation(r.matrixWorld),Zr.setFromRotationMatrix(ji),this.quaternion.premultiply(Zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(N0),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wm),gu.child=t,this.dispatchEvent(gu),gu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(N0),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,Mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,Sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};$n.DEFAULT_UP=new F(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new F,Qi=new F,xu=new F,ts=new F,Kr=new F,$r=new F,F0=new F,bu=new F,yu=new F,_u=new F,vu=new ke,Mu=new ke,Su=new ke,As=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),vi.subVectors(t,e),r.cross(vi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){vi.subVectors(r,e),Qi.subVectors(n,e),xu.subVectors(t,e);let o=vi.dot(vi),a=vi.dot(Qi),l=vi.dot(xu),c=Qi.dot(Qi),h=Qi.dot(xu),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return s.set(1-p-m,m,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return vu.setScalar(0),Mu.setScalar(0),Su.setScalar(0),vu.fromBufferAttribute(t,e),Mu.fromBufferAttribute(t,n),Su.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(vu,s.x),o.addScaledVector(Mu,s.y),o.addScaledVector(Su,s.z),o}static isFrontFacing(t,e,n,r){return vi.subVectors(n,e),Qi.subVectors(t,e),vi.cross(Qi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),vi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Kr.subVectors(r,n),$r.subVectors(s,n),bu.subVectors(t,n);let l=Kr.dot(bu),c=$r.dot(bu);if(l<=0&&c<=0)return e.copy(n);yu.subVectors(t,r);let h=Kr.dot(yu),f=$r.dot(yu);if(h>=0&&f<=h)return e.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Kr,o);_u.subVectors(t,s);let p=Kr.dot(_u),m=$r.dot(_u);if(m>=0&&p<=m)return e.copy(s);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector($r,a);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return F0.subVectors(s,r),a=(f-h)/(f-h+(p-m)),e.copy(r).addScaledVector(F0,a);let d=1/(g+x+u);return o=x*d,a=u*d,e.copy(n).addScaledVector(Kr,o).addScaledVector($r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},xc={h:0,s:0,l:0};function wu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=re.workingColorSpace){if(t=pm(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=wu(o,s,t+1/3),this.g=wu(o,s,t),this.b=wu(o,s,t-1/3)}return re.colorSpaceToWorking(this,r),this}setStyle(t,e=Jn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jn){let n=Fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=eo(t.r),this.g=eo(t.g),this.b=eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jn){return re.workingToColorSpace(Sn.copy(this),t),Math.round(ee(Sn.r*255,0,255))*65536+Math.round(ee(Sn.g*255,0,255))*256+Math.round(ee(Sn.b*255,0,255))}getHexString(t=Jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,r=Sn.g,s=Sn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Jn){re.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,r=Sn.b;return t!==Jn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+e,Ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ts),t.getHSL(xc);let n=ou(Ts.h,xc.h,e),r=ou(Ts.s,xc.s,e),s=ou(Ts.l,xc.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new le;le.NAMES=Fd;var Tm=0,Ls=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=is,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Lc,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==ns&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ic&&(n.blendSrc=this.blendSrc),this.blendDst!==Lc&&(n.blendDst=this.blendDst),this.blendEquation!==Ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ur=class extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new F,bc=new ie,Em=0,wn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bc.fromBufferAttribute(this,e),bc.applyMatrix3(t),this.setXY(e,bc.x,bc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),r=be(r,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nc&&(t.usage=this.usage),t}};var ua=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fa=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Am=0,ri=new Pe,Tu=new $n,jr=new F,Zn=new Is,na=new Is,fn=new F,ze=class i extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($u(t)?fa:ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Gt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Tu.lookAt(t),Tu.updateMatrix(),this.applyMatrix4(Tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];na.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Zn.min,na.min),Zn.expandByPoint(fn),fn.addVectors(Zn.max,na.max),Zn.expandByPoint(fn)):(Zn.expandByPoint(na.min),Zn.expandByPoint(na.max))}Zn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)fn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(fn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fn.fromBufferAttribute(a,c),l&&(jr.fromBufferAttribute(t,c),fn.add(jr)),r=Math.max(r,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new F,l[E]=new F;let c=new F,h=new F,f=new F,u=new ie,p=new ie,m=new ie,x=new F,g=new F;function d(E,S,w){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,w),u.fromBufferAttribute(s,E),p.fromBufferAttribute(s,S),m.fromBufferAttribute(s,w),h.sub(c),f.sub(c),p.sub(u),m.sub(u);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(R),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(R),a[E].add(x),a[S].add(x),a[w].add(x),l[E].add(g),l[S].add(g),l[w].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,S=b.length;E<S;++E){let w=b[E],R=w.start,L=w.count;for(let D=R,N=R+L;D<N;D+=3)d(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new F,M=new F,v=new F,T=new F;function _(E){v.fromBufferAttribute(r,E),T.copy(v);let S=a[E];y.copy(S),y.sub(v.multiplyScalar(v.dot(S))).normalize(),M.crossVectors(T,S);let R=M.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,R)}for(let E=0,S=b.length;E<S;++E){let w=b[E],R=w.start,L=w.count;for(let D=R,N=R+L;D<N;D+=3)_(t.getX(D+0)),_(t.getX(D+1)),_(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let d=0;d<h;d++)u[m++]=c[p++]}return new wn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},z0=new Pe,rr=new la,yc=new hr,O0=new F,_c=new F,vc=new F,Mc=new F,Eu=new F,Sc=new F,B0=new F,wc=new F,tn=class extends $n{constructor(t=new ze,e=new ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Sc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(Eu.fromBufferAttribute(f,t),o?Sc.addScaledVector(Eu,h):Sc.addScaledVector(Eu.sub(e),h))}e.add(Sc)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(s),rr.copy(t.ray).recast(t.near),!(yc.containsPoint(rr.origin)===!1&&(rr.intersectSphere(yc,O0)===null||rr.origin.distanceToSquared(O0)>(t.far-t.near)**2))&&(z0.copy(s).invert(),rr.copy(t.ray).applyMatrix4(z0),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],d=o[g.materialIndex],b=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=b,v=y;M<v;M+=3){let T=a.getX(M),_=a.getX(M+1),E=a.getX(M+2);r=Tc(this,d,t,n,c,h,f,T,_,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let b=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);r=Tc(this,o,t,n,c,h,f,b,y,M),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],d=o[g.materialIndex],b=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=b,v=y;M<v;M+=3){let T=M,_=M+1,E=M+2;r=Tc(this,d,t,n,c,h,f,T,_,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let b=g,y=g+1,M=g+2;r=Tc(this,o,t,n,c,h,f,b,y,M),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function Cm(i,t,e,n,r,s,o,a){let l;if(t.side===yn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===ns,a),l===null)return null;wc.copy(a),wc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wc);return c<e.near||c>e.far?null:{distance:c,point:wc.clone(),object:i}}function Tc(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,_c),i.getVertexPosition(l,vc),i.getVertexPosition(c,Mc);let h=Cm(i,t,e,n,_c,vc,Mc,B0);if(h){let f=new F;As.getBarycoord(B0,_c,vc,Mc,f),r&&(h.uv=As.getInterpolatedAttribute(r,a,l,c,f,new ie)),s&&(h.uv1=As.getInterpolatedAttribute(s,a,l,c,f,new ie)),o&&(h.normal=As.getInterpolatedAttribute(o,a,l,c,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};As.getNormal(_c,vc,Mc,u.normal),h.face=u,h.barycoord=f}return h}var Ds=class i extends ze{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,r,o,2),m("x","z","y",1,-1,t,n,-e,r,o,3),m("x","y","z",1,-1,t,e,n,r,s,4),m("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2));function m(x,g,d,b,y,M,v,T,_,E,S){let w=M/_,R=v/E,L=M/2,D=v/2,N=T/2,H=_+1,V=E+1,j=0,W=0,ot=new F;for(let ft=0;ft<V;ft++){let xt=ft*R-D;for(let Ht=0;Ht<H;Ht++){let Vt=Ht*w-L;ot[x]=Vt*b,ot[g]=xt*y,ot[d]=N,c.push(ot.x,ot.y,ot.z),ot[x]=0,ot[g]=0,ot[d]=T>0?1:-1,h.push(ot.x,ot.y,ot.z),f.push(Ht/_),f.push(1-ft/E),j+=1}}for(let ft=0;ft<E;ft++)for(let xt=0;xt<_;xt++){let Ht=u+xt+H*ft,Vt=u+xt+H*(ft+1),ue=u+(xt+1)+H*(ft+1),se=u+(xt+1)+H*ft;l.push(Ht,Vt,se),l.push(Vt,ue,se),W+=6}a.addGroup(p,W,S),p+=W,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function yr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=yr(i[e]);for(let r in n)t[r]=n[r]}return t}function Rm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ju(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var zd={clone:yr,merge:Tn},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ve=class extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=Rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},da=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Es=new F,k0=new ie,V0=new ie,Qe=class extends da{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ru*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fc*2*Math.atan(Math.tan(ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,k0,V0),e.subVectors(V0,k0)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ru*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qr=-90,to=1,kc=class extends $n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qe(Qr,to,t,e);r.layers=this.layers,this.add(r);let s=new Qe(Qr,to,t,e);s.layers=this.layers,this.add(s);let o=new Qe(Qr,to,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Qr,to,t,e);a.layers=this.layers,this.add(a);let l=new Qe(Qr,to,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Qr,to,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pa=class extends In{constructor(t=[],e=xr,n,r,s,o,a,l,c,h){super(t,e,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vc=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new pa(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ds(5,5,5),s=new ve({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:rs});s.uniforms.tEquirect.value=e;let o=new tn(r,s),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=Kn),new kc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Re=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lm={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var fr=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nc,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new F,Us=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ui(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),r=be(r,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ma=class extends In{constructor(t=null,e=1,n=1,r,s,o,a,l,c=Bn,h=Bn,f,u){super(null,o,a,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Au=new F,Dm=new F,Um=new Gt,Di=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Au.subVectors(n,e).cross(Dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Au),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Um.getNormalMatrix(t),r=this.coplanarPoint(Au).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new hr,Nm=new ie(.5,.5),Ec=new F,ga=class{constructor(t=new Di,e=new Di,n=new Di,r=new Di,s=new Di,o=new Di){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],p=s[7],m=s[8],x=s[9],g=s[10],d=s[11],b=s[12],y=s[13],M=s[14],v=s[15];if(r[0].setComponents(c-o,p-h,d-m,v-b).normalize(),r[1].setComponents(c+o,p+h,d+m,v+b).normalize(),r[2].setComponents(c+a,p+f,d+x,v+y).normalize(),r[3].setComponents(c-a,p-f,d-x,v-y).normalize(),n)r[4].setComponents(l,u,g,M).normalize(),r[5].setComponents(c-l,p-u,d-g,v-M).normalize();else if(r[4].setComponents(c-l,p-u,d-g,v-M).normalize(),e===Mi)r[5].setComponents(c+l,p+u,d+g,v+M).normalize();else if(e===oa)r[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);let e=Nm.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Ec.x=r.normal.x>0?t.max.x:t.min.x,Ec.y=r.normal.y>0?t.max.y:t.min.y,Ec.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ao=class extends Ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gc=new F,Wc=new F,H0=new Pe,ia=new la,Ac=new hr,Cu=new F,G0=new F,Xc=class extends $n{constructor(t=new ze,e=new ao){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Gc.fromBufferAttribute(e,r-1),Wc.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Gc.distanceTo(Wc);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(r),Ac.radius+=s,t.ray.intersectsSphere(Ac)===!1)return;H0.copy(r).invert(),ia.copy(t.ray).applyMatrix4(H0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=c){let d=h.getX(x),b=h.getX(x+1),y=Cc(this,t,ia,l,d,b,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(p),d=Cc(this,t,ia,l,x,g,m-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=c){let d=Cc(this,t,ia,l,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){let x=Cc(this,t,ia,l,m-1,p,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Cc(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(Gc.fromBufferAttribute(a,r),Wc.fromBufferAttribute(a,s),e.distanceSqToSegment(Gc,Wc,Cu,G0)>n)return;Cu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Cu);if(!(c<t.near||c>t.far))return{distance:c,point:G0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var W0=new F,X0=new F,dr=class extends Xc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)W0.fromBufferAttribute(e,r),X0.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+W0.distanceTo(X0);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dn=class extends In{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xa=class extends In{constructor(t,e,n=Os,r,s,o,a=Bn,l=Bn,c,h=io,f=1){if(h!==io&&h!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ba=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var pr=class i extends ze{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],p=[],m=0,x=[],g=n/2,d=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(p,2));function b(){let M=new F,v=new F,T=0,_=(e-t)/n;for(let E=0;E<=s;E++){let S=[],w=E/s,R=w*(e-t)+t;for(let L=0;L<=r;L++){let D=L/r,N=D*l+a,H=Math.sin(N),V=Math.cos(N);v.x=R*H,v.y=-w*n+g,v.z=R*V,f.push(v.x,v.y,v.z),M.set(H,_,V).normalize(),u.push(M.x,M.y,M.z),p.push(D,1-w),S.push(m++)}x.push(S)}for(let E=0;E<r;E++)for(let S=0;S<s;S++){let w=x[S][E],R=x[S+1][E],L=x[S+1][E+1],D=x[S][E+1];(t>0||S!==0)&&(h.push(w,R,D),T+=3),(e>0||S!==s-1)&&(h.push(R,L,D),T+=3)}c.addGroup(d,T,0),d+=T}function y(M){let v=m,T=new ie,_=new F,E=0,S=M===!0?t:e,w=M===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,g*w,0),u.push(0,w,0),p.push(.5,.5),m++;let R=m;for(let L=0;L<=r;L++){let N=L/r*l+a,H=Math.cos(N),V=Math.sin(N);_.x=S*V,_.y=g*w,_.z=S*H,f.push(_.x,_.y,_.z),u.push(0,w,0),T.x=H*.5+.5,T.y=V*.5*w+.5,p.push(T.x,T.y),m++}for(let L=0;L<r;L++){let D=v+L,N=R+L;M===!0?h.push(N,N+1,D):h.push(N+1,N,D),E+=3}c.addGroup(d,E,M===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qc=class i extends ze{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(s.slice(),3)),this.setAttribute("uv",new te(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new F,M=new F,v=new F;for(let T=0;T<e.length;T+=3)p(e[T+0],y),p(e[T+1],M),p(e[T+2],v),l(y,M,v,b)}function l(b,y,M,v){let T=v+1,_=[];for(let E=0;E<=T;E++){_[E]=[];let S=b.clone().lerp(M,E/T),w=y.clone().lerp(M,E/T),R=T-E;for(let L=0;L<=R;L++)L===0&&E===T?_[E][L]=S:_[E][L]=S.clone().lerp(w,L/R)}for(let E=0;E<T;E++)for(let S=0;S<2*(T-E)-1;S++){let w=Math.floor(S/2);S%2===0?(u(_[E][w+1]),u(_[E+1][w]),u(_[E][w])):(u(_[E][w+1]),u(_[E+1][w+1]),u(_[E+1][w]))}}function c(b){let y=new F;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(b),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function h(){let b=new F;for(let y=0;y<s.length;y+=3){b.x=s[y+0],b.y=s[y+1],b.z=s[y+2];let M=g(b)/2/Math.PI+.5,v=d(b)/Math.PI+.5;o.push(M,1-v)}m(),f()}function f(){for(let b=0;b<o.length;b+=6){let y=o[b+0],M=o[b+2],v=o[b+4],T=Math.max(y,M,v),_=Math.min(y,M,v);T>.9&&_<.1&&(y<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),v<.2&&(o[b+4]+=1))}}function u(b){s.push(b.x,b.y,b.z)}function p(b,y){let M=b*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){let b=new F,y=new F,M=new F,v=new F,T=new ie,_=new ie,E=new ie;for(let S=0,w=0;S<s.length;S+=9,w+=6){b.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),M.set(s[S+6],s[S+7],s[S+8]),T.set(o[w+0],o[w+1]),_.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),v.copy(b).add(y).add(M).divideScalar(3);let R=g(v);x(T,w+0,b,R),x(_,w+2,y,R),x(E,w+4,M,R)}}function x(b,y,M,v){v<0&&b.x===1&&(o[y]=b.x-1),M.x===0&&M.z===0&&(o[y]=v/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},ya=class i extends qc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var jn=class i extends ze{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,f=t/a,u=e/l,p=[],m=[],x=[],g=[];for(let d=0;d<h;d++){let b=d*u-o;for(let y=0;y<c;y++){let M=y*f-s;m.push(M,-b,0),x.push(0,0,1),g.push(y/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<a;b++){let y=b+c*d,M=b+c*(d+1),v=b+1+c*(d+1),T=b+1+c*d;p.push(y,M,T),p.push(M,v,T)}this.setIndex(p),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_a=class i extends ze{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/r,p=new F,m=new ie;for(let x=0;x<=r;x++){for(let g=0;g<=n;g++){let d=s+g/n*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let x=0;x<r;x++){let g=x*(n+1);for(let d=0;d<n;d++){let b=d+g,y=b,M=b+n+1,v=b+n+2,T=b+1;a.push(y,M,T),a.push(M,v,T)}}this.setIndex(a),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var co=class i extends ze{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new F,u=new F,p=[],m=[],x=[],g=[];for(let d=0;d<=n;d++){let b=[],y=d/n,M=0;d===0&&o===0?M=.5/e:d===n&&l===Math.PI&&(M=-.5/e);for(let v=0;v<=e;v++){let T=v/e;f.x=-t*Math.cos(r+T*s)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(r+T*s)*Math.sin(o+y*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(T+M,1-y),b.push(c++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let y=h[d][b+1],M=h[d][b],v=h[d+1][b],T=h[d+1][b+1];(d!==0||o>0)&&p.push(y,M,T),(d!==n-1||l<Math.PI)&&p.push(M,v,T)}this.setIndex(p),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ns=class i extends ze{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new F,f=new F,u=new F;for(let p=0;p<=n;p++)for(let m=0;m<=r;m++){let x=m/r*s,g=p/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=r;m++){let x=(r+1)*p+m-1,g=(r+1)*(p-1)+m-1,d=(r+1)*(p-1)+m,b=(r+1)*p+m;o.push(x,g,b),o.push(g,d,b)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Yc=class extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zc=class extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Rc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var mr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jc=class extends mr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pu:s=t,a=2*e-n;break;case Iu:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:o=t,l=2*n-e;break;case Iu:o=1,l=n+r[1]-r[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(r-e),x=m*m,g=x*m,d=-u*g+2*u*x-u*m,b=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-p)*g+(1.5+p)*x+.5*m,M=p*g-p*x;for(let v=0;v!==a;++v)s[v]=d*o[h+v]+b*o[c+v]+y*o[l+v]+M*o[f+v];return s}},Kc=class extends mr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(r-e),f=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*h;return s}},$c=class extends mr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Qn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rc(e,this.TimeBufferType),this.values=Rc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rc(t.times,Array),values:Rc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case Uc:e=this.InterpolantFactoryMethodLinear;break;case Pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Uc;case this.InterpolantFactoryMethodSmooth:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Fm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Uc;var Fs=class extends Qn{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=sa;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends Qn{constructor(t,e,n,r){super(t,e,n,r)}};jc.prototype.ValueTypeName="color";var Qc=class extends Qn{constructor(t,e,n,r){super(t,e,n,r)}};Qc.prototype.ValueTypeName="number";var tl=class extends mr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)Si.slerpFlat(s,0,o,c-a,o,c,l);return s}},va=class extends Qn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends Qn{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=sa;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Qn{constructor(t,e,n,r){super(t,e,n,r)}};el.prototype.ValueTypeName="vector";var nl=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Od=new nl,il=class{constructor(t){this.manager=t!==void 0?t:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};il.DEFAULT_MATERIAL_NAME="__DEFAULT";var sl=class extends da{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ma=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Qu="\\[\\]\\.:\\/",zm=new RegExp("["+Qu+"]","g"),tf="[^"+Qu+"]",Om="[^"+Qu.replace("\\.","")+"]",Bm=/((?:WC+[\/:])*)/.source.replace("WC",tf),km=/(WCOD+)?/.source.replace("WCOD",Om),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),Gm=new RegExp("^"+Bm+km+Vm+Hm+"$"),Wm=["material","materials","bones","map"],Du=class{constructor(t,e,n){let r=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(t){let e=Gm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Wm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Du;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Oy=new Float32Array(1);var Sa=class extends Hc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};function ef(i,t,e,n){let r=Xm(n);switch(e){case Wu:return i*t;case qu:return i*t/r.components*r.byteLength;case yl:return i*t/r.components*r.byteLength;case Yu:return i*t*2/r.components*r.byteLength;case _l:return i*t*2/r.components*r.byteLength;case Xu:return i*t*3/r.components*r.byteLength;case ci:return i*t*4/r.components*r.byteLength;case vl:return i*t*4/r.components*r.byteLength;case Ea:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case Tl:return Math.max(i,16)*Math.max(t,8)/4;case Ml:case wl:return Math.max(i,8)*Math.max(t,8)/2;case El:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xm(i){switch(i){case Oi:case ku:return{byteLength:1,components:1};case lo:case Vu:case ho:return{byteLength:2,components:1};case xl:case bl:return{byteLength:2,components:4};case Os:case gl:case Bi:return{byteLength:4,components:1};case Hu:case Gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cp(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Ym(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){let m=f[u],x=f[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){let x=f[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t1=`#ifdef USE_AOMAP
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
#endif`,e1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n1=`#ifdef USE_BATCHING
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
#endif`,i1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a1=`#ifdef USE_IRIDESCENCE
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
#endif`,c1=`#ifdef USE_BUMPMAP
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,x1=`#define PI 3.141592653589793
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
} // validated`,b1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y1=`vec3 transformedNormal = objectNormal;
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
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w1="gl_FragColor = linearToOutputTexel( gl_FragColor );",T1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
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
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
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
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,V1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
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
#endif`,q1=`struct PhysicalMaterial {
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
}`,Y1=`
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
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
}`,ex=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,cx=`uniform vec3 diffuse;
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
}`,lx=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,dx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,bx=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,_x=`#define TOON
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
}`,vx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,wx=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Zm,alphahash_pars_fragment:Jm,alphamap_fragment:Km,alphamap_pars_fragment:$m,alphatest_fragment:jm,alphatest_pars_fragment:Qm,aomap_fragment:t1,aomap_pars_fragment:e1,batching_pars_vertex:n1,batching_vertex:i1,begin_vertex:s1,beginnormal_vertex:r1,bsdfs:o1,iridescence_fragment:a1,bumpmap_pars_fragment:c1,clipping_planes_fragment:l1,clipping_planes_pars_fragment:h1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:f1,color_fragment:d1,color_pars_fragment:p1,color_pars_vertex:m1,color_vertex:g1,common:x1,cube_uv_reflection_fragment:b1,defaultnormal_vertex:y1,displacementmap_pars_vertex:_1,displacementmap_vertex:v1,emissivemap_fragment:M1,emissivemap_pars_fragment:S1,colorspace_fragment:w1,colorspace_pars_fragment:T1,envmap_fragment:E1,envmap_common_pars_fragment:A1,envmap_pars_fragment:C1,envmap_pars_vertex:R1,envmap_physical_pars_fragment:k1,envmap_vertex:P1,fog_vertex:I1,fog_pars_vertex:L1,fog_fragment:D1,fog_pars_fragment:U1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:F1,lights_lambert_fragment:z1,lights_lambert_pars_fragment:O1,lights_pars_begin:B1,lights_toon_fragment:V1,lights_toon_pars_fragment:H1,lights_phong_fragment:G1,lights_phong_pars_fragment:W1,lights_physical_fragment:X1,lights_physical_pars_fragment:q1,lights_fragment_begin:Y1,lights_fragment_maps:Z1,lights_fragment_end:J1,logdepthbuf_fragment:K1,logdepthbuf_pars_fragment:$1,logdepthbuf_pars_vertex:j1,logdepthbuf_vertex:Q1,map_fragment:tg,map_pars_fragment:eg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:cg,morphtarget_pars_vertex:lg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:fg,normal_pars_fragment:dg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:yg,iridescence_pars_fragment:_g,opaque_fragment:vg,packing:Mg,premultiplied_alpha_fragment:Sg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Eg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Lg,skinbase_vertex:Dg,skinning_pars_vertex:Ug,skinning_vertex:Ng,skinnormal_vertex:Fg,specularmap_fragment:zg,specularmap_pars_fragment:Og,tonemapping_fragment:Bg,tonemapping_pars_fragment:kg,transmission_fragment:Vg,transmission_pars_fragment:Hg,uv_pars_fragment:Gg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:Kg,cube_vert:$g,cube_frag:jg,depth_vert:Qg,depth_frag:tx,distanceRGBA_vert:ex,distanceRGBA_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:cx,meshlambert_vert:lx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:bx,meshtoon_vert:yx,meshtoon_frag:_x,points_vert:vx,points_frag:Mx,shadow_vert:Sx,shadow_frag:wx,sprite_vert:Tx,sprite_frag:Ex},dt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},ki={basic:{uniforms:Tn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Tn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new le(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Tn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Tn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Tn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new le(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Tn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Tn([dt.points,dt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Tn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Tn([dt.common,dt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Tn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Tn([dt.sprite,dt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Tn([dt.common,dt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Tn([dt.lights,dt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ki.physical={uniforms:Tn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Kl={r:0,b:0,g:0},_r=new ai,Ax=new Pe;function Cx(i,t,e,n,r,s,o){let a=new le(0),l=s===!0?0:1,c,h,f=null,u=0,p=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function x(y){let M=!1,v=m(y);v===null?d(a,l):v&&v.isColor&&(d(v,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,M){let v=m(M);v&&(v.isCubeTexture||v.mapping===wa)?(h===void 0&&(h=new tn(new Ds(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:yr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,_,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),_r.copy(M.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(_r)),h.material.toneMapped=re.getTransfer(v.colorSpace)!==me,(f!==v||u!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new tn(new jn(2,2),new ve({name:"BackgroundMaterial",uniforms:yr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=re.getTransfer(v.colorSpace)!==me,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,M){y.getRGB(Kl,ju(i)),n.buffers.color.setClear(Kl.r,Kl.g,Kl.b,M,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:x,addToRenderList:g,dispose:b}}function Rx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,o=!1;function a(w,R,L,D,N){let H=!1,V=f(D,L,R);s!==V&&(s=V,c(s.object)),H=p(w,D,L,N),H&&m(w,D,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(w,R,L,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function f(w,R,L){let D=L.wireframe===!0,N=n[w.id];N===void 0&&(N={},n[w.id]=N);let H=N[R.id];H===void 0&&(H={},N[R.id]=H);let V=H[D];return V===void 0&&(V=u(l()),H[D]=V),V}function u(w){let R=[],L=[],D=[];for(let N=0;N<e;N++)R[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:D,object:w,attributes:{},index:null}}function p(w,R,L,D){let N=s.attributes,H=R.attributes,V=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let ft=N[W],xt=H[W];if(xt===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),ft===void 0||ft.attribute!==xt||xt&&ft.data!==xt.data)return!0;V++}return s.attributesNum!==V||s.index!==D}function m(w,R,L,D){let N={},H=R.attributes,V=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let ft=H[W];ft===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(ft=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(ft=w.instanceColor));let xt={};xt.attribute=ft,ft&&ft.data&&(xt.data=ft.data),N[W]=xt,V++}s.attributes=N,s.attributesNum=V,s.index=D}function x(){let w=s.newAttributes;for(let R=0,L=w.length;R<L;R++)w[R]=0}function g(w){d(w,0)}function d(w,R){let L=s.newAttributes,D=s.enabledAttributes,N=s.attributeDivisors;L[w]=1,D[w]===0&&(i.enableVertexAttribArray(w),D[w]=1),N[w]!==R&&(i.vertexAttribDivisor(w,R),N[w]=R)}function b(){let w=s.newAttributes,R=s.enabledAttributes;for(let L=0,D=R.length;L<D;L++)R[L]!==w[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function y(w,R,L,D,N,H,V){V===!0?i.vertexAttribIPointer(w,R,L,N,H):i.vertexAttribPointer(w,R,L,D,N,H)}function M(w,R,L,D){x();let N=D.attributes,H=L.getAttributes(),V=R.defaultAttributeValues;for(let j in H){let W=H[j];if(W.location>=0){let ot=N[j];if(ot===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(ot=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(ot=w.instanceColor)),ot!==void 0){let ft=ot.normalized,xt=ot.itemSize,Ht=t.get(ot);if(Ht===void 0)continue;let Vt=Ht.buffer,ue=Ht.type,se=Ht.bytesPerElement,J=ue===i.INT||ue===i.UNSIGNED_INT||ot.gpuType===gl;if(ot.isInterleavedBufferAttribute){let nt=ot.data,B=nt.stride,G=ot.offset;if(nt.isInstancedInterleavedBuffer){for(let ut=0;ut<W.locationSize;ut++)d(W.location+ut,nt.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ut=0;ut<W.locationSize;ut++)g(W.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let ut=0;ut<W.locationSize;ut++)y(W.location+ut,xt/W.locationSize,ue,ft,B*se,(G+xt/W.locationSize*ut)*se,J)}else{if(ot.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)d(W.location+nt,ot.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let nt=0;nt<W.locationSize;nt++)g(W.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let nt=0;nt<W.locationSize;nt++)y(W.location+nt,xt/W.locationSize,ue,ft,xt*se,xt/W.locationSize*nt*se,J)}}else if(V!==void 0){let ft=V[j];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(W.location,ft);break;case 3:i.vertexAttrib3fv(W.location,ft);break;case 4:i.vertexAttrib4fv(W.location,ft);break;default:i.vertexAttrib1fv(W.location,ft)}}}}b()}function v(){E();for(let w in n){let R=n[w];for(let L in R){let D=R[L];for(let N in D)h(D[N].object),delete D[N];delete R[L]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let L in R){let D=R[L];for(let N in D)h(D[N].object),delete D[N];delete R[L]}delete n[w.id]}function _(w){for(let R in n){let L=n[R];if(L[w.id]===void 0)continue;let D=L[w.id];for(let N in D)h(D[N].object),delete D[N];delete L[w.id]}}function E(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Px(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];e.update(p,n,1)}function l(c,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ix(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==ci&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Oi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==Bi&&!E)}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:v,maxSamples:T}}function Lx(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Di,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||r;return r=u,n=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!r||m===null||m.length===0||s&&!g)s?h(null):c();else{let b=s?0:n,y=b*4,M=d.clippingState||null;l.value=M,M=h(m,u,y,p);for(let v=0;v!==y;++v)M[v]=e[v];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let d=p+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,M=p;y!==x;++y,M+=4)o.copy(f[y]).applyMatrix4(b,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Dx(i){let t=new WeakMap;function e(o,a){return a===dl?o.mapping=xr:a===pl&&(o.mapping=br),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===dl||a===pl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Vc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var mo=4,Bd=[.125,.215,.35,.446,.526,.582],Sr=20,nf=new sl,kd=new le,sf=null,rf=0,of=0,af=!1,Mr=(1+Math.sqrt(5))/2,po=1/Mr,Vd=[new F(-Mr,po,0),new F(Mr,po,0),new F(-po,0,Mr),new F(po,0,Mr),new F(0,Mr,-po),new F(0,Mr,po),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Ux=new F,Ql=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=Ux}=s;sf=this._renderer.getRenderTarget(),rf=this._renderer.getActiveCubeFace(),of=this._renderer.getActiveMipmapLevel(),af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sf,rf,of),this._renderer.xr.enabled=af,t.scissorTest=!1,$l(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xr||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sf=this._renderer.getRenderTarget(),rf=this._renderer.getActiveCubeFace(),of=this._renderer.getActiveMipmapLevel(),af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:ho,format:ci,colorSpace:lr,depthBuffer:!1},r=Hd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hd(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nx(s)),this._blurMaterial=Fx(s,t,e)}return r}_compileMaterial(t){let e=new tn(this._lodPlanes[0],t);this._renderer.compile(e,nf)}_sceneToCubeUV(t,e,n,r,s){let l=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(kd),f.toneMapping=os,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new ur({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new tn(new Ds,x),d=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,d=!0):(x.color.copy(kd),d=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):M===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let v=this._cubeSize;$l(r,M*v,y>2?v:0,v,v),f.setRenderTarget(r),d&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=u,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===xr||t.mapping===br;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new tn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;$l(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,nf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Vd[(r-s-1)%Vd.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new tn(this._lodPlanes[r],c),u=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Sr-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Sr;g>Sr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Sr}`);let d=[],b=0;for(let _=0;_<Sr;++_){let E=_/x,S=Math.exp(-E*E/2);d.push(S),_===0?b+=S:_<g&&(b+=2*S)}for(let _=0;_<d.length;_++)d[_]=d[_]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;let M=this._sizeLods[r],v=3*M*(r>y-mo?r-y+mo:0),T=4*(this._cubeSize-M);$l(e,v,T,3*M,2*M),l.setRenderTarget(e),l.render(f,nf)}};function Nx(i){let t=[],e=[],n=[],r=i,s=i-mo+1+Bd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>i-mo?l=Bd[o-i+mo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,x=3,g=2,d=1,b=new Float32Array(x*m*p),y=new Float32Array(g*m*p),M=new Float32Array(d*m*p);for(let T=0;T<p;T++){let _=T%3*2/3-1,E=T>2?0:-1,S=[_,E,0,_+2/3,E,0,_+2/3,E+1,0,_,E,0,_+2/3,E+1,0,_,E+1,0];b.set(S,x*m*T),y.set(u,g*m*T);let w=[T,T,T,T,T,T];M.set(w,d*m*T)}let v=new ze;v.setAttribute("position",new wn(b,x)),v.setAttribute("uv",new wn(y,g)),v.setAttribute("faceIndex",new wn(M,d)),t.push(v),r>mo&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hd(i,t,e){let n=new oi(i,t,e);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $l(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Fx(i,t,e){let n=new Float32Array(Sr),r=new F(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xf(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Gd(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xf(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Wd(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function xf(){return`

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
	`}function zx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===dl||l===pl,h=l===xr||l===br;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ql(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(e===null&&(e=new Ql(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ox(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&so("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Bx(i,t,e,n){let r={},s=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];let p=s.get(u);p&&(t.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER)}function c(f){let u=[],p=f.index,m=f.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let y=0,M=b.length;y<M;y+=3){let v=b[y+0],T=b[y+1],_=b[y+2];u.push(v,T,T,_,_,v)}}else if(m!==void 0){let b=m.array;x=m.version;for(let y=0,M=b.length/3-1;y<M;y+=3){let v=y+0,T=y+1,_=y+2;u.push(v,T,T,_,_,v)}}else return;let g=new($u(u)?fa:ua)(u,1);g.version=x;let d=s.get(f);d&&t.remove(d),s.set(f,g)}function h(f){let u=s.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function kx(i,t,e){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,s,u*o),e.update(p,n,1)}function c(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,s,u*o,m),e.update(p,n,m))}function h(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,n,1)}function f(u,p,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)c(u[d]/o,p[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,x,0,m);let d=0;for(let b=0;b<m;b++)d+=p[b]*x[b];e.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Vx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Hx(i,t,e){let n=new WeakMap,r=new ke;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let S=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let M=a.attributes.position.count*y,v=1;M>t.maxTextureSize&&(v=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*v*4*f),_=new ca(T,M,v,f);_.type=Bi,_.needsUpdate=!0;let E=y*4;for(let w=0;w<f;w++){let R=g[w],L=d[w],D=b[w],N=M*v*4*w;for(let H=0;H<R.count;H++){let V=H*E;p===!0&&(r.fromBufferAttribute(R,H),T[N+V+0]=r.x,T[N+V+1]=r.y,T[N+V+2]=r.z,T[N+V+3]=0),m===!0&&(r.fromBufferAttribute(L,H),T[N+V+4]=r.x,T[N+V+5]=r.y,T[N+V+6]=r.z,T[N+V+7]=0),x===!0&&(r.fromBufferAttribute(D,H),T[N+V+8]=r.x,T[N+V+9]=r.y,T[N+V+10]=r.z,T[N+V+11]=D.itemSize===4?r.w:1)}}u={count:f,texture:_,size:new ie(M,v)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Gx(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var lp=new In,Xd=new xa(1,1),hp=new ca,up=new Bc,fp=new pa,qd=[],Yd=[],Zd=new Float32Array(16),Jd=new Float32Array(9),Kd=new Float32Array(4);function xo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=qd[r];if(s===void 0&&(s=new Float32Array(r),qd[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eh(i,t){let e=Yd[t];e===void 0&&(e=new Int32Array(t),Yd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function Zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Kd.set(n),i.uniformMatrix2fv(this.addr,!1,Kd),nn(e,n)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Jd.set(n),i.uniformMatrix3fv(this.addr,!1,Jd),nn(e,n)}}function Kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Zd.set(n),i.uniformMatrix4fv(this.addr,!1,Zd),nn(e,n)}}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function t2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function e2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function n2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function i2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function s2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function r2(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Xd.compareFunction=Zu,s=Xd):s=lp,e.setTexture2D(t||s,r)}function o2(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||up,r)}function a2(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||fp,r)}function c2(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||hp,r)}function l2(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return Jx;case 35676:return Kx;case 5124:case 35670:return $x;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return t2;case 5125:return e2;case 36294:return n2;case 36295:return i2;case 36296:return s2;case 35678:case 36198:case 36298:case 36306:case 35682:return r2;case 35679:case 36299:case 36307:return o2;case 35680:case 36300:case 36308:case 36293:return a2;case 36289:case 36303:case 36311:case 36292:return c2}}function h2(i,t){i.uniform1fv(this.addr,t)}function u2(i,t){let e=xo(t,this.size,2);i.uniform2fv(this.addr,e)}function f2(i,t){let e=xo(t,this.size,3);i.uniform3fv(this.addr,e)}function d2(i,t){let e=xo(t,this.size,4);i.uniform4fv(this.addr,e)}function p2(i,t){let e=xo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function m2(i,t){let e=xo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function g2(i,t){let e=xo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function x2(i,t){i.uniform1iv(this.addr,t)}function b2(i,t){i.uniform2iv(this.addr,t)}function y2(i,t){i.uniform3iv(this.addr,t)}function _2(i,t){i.uniform4iv(this.addr,t)}function v2(i,t){i.uniform1uiv(this.addr,t)}function M2(i,t){i.uniform2uiv(this.addr,t)}function S2(i,t){i.uniform3uiv(this.addr,t)}function w2(i,t){i.uniform4uiv(this.addr,t)}function T2(i,t,e){let n=this.cache,r=t.length,s=eh(e,r);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||lp,s[o])}function E2(i,t,e){let n=this.cache,r=t.length,s=eh(e,r);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||up,s[o])}function A2(i,t,e){let n=this.cache,r=t.length,s=eh(e,r);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||fp,s[o])}function C2(i,t,e){let n=this.cache,r=t.length,s=eh(e,r);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||hp,s[o])}function R2(i){switch(i){case 5126:return h2;case 35664:return u2;case 35665:return f2;case 35666:return d2;case 35674:return p2;case 35675:return m2;case 35676:return g2;case 5124:case 35670:return x2;case 35667:case 35671:return b2;case 35668:case 35672:return y2;case 35669:case 35673:return _2;case 5125:return v2;case 36294:return M2;case 36295:return S2;case 36296:return w2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return C2}}var lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=l2(e.type)}},hf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R2(e.type)}},uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},cf=/(\w+)(\])?(\[|\.)?/g;function $d(i,t){i.seq.push(t),i.map[t.id]=t}function P2(i,t,e){let n=i.name,r=n.length;for(cf.lastIndex=0;;){let s=cf.exec(n),o=cf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){$d(e,c===void 0?new lf(a,i,t):new hf(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new uf(a),$d(e,f)),e=f}}}var go=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);P2(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function jd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var I2=37297,L2=0;function D2(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Qd=new Gt;function U2(i){re._getMatrix(Qd,re.workingColorSpace,i);let t=`mat3( ${Qd.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case ra:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+D2(i.getShaderSource(t),a)}else return s}function N2(i,t){let e=U2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F2(i,t){let e;switch(t){case md:e="Linear";break;case gd:e="Reinhard";break;case xd:e="Cineon";break;case bd:e="ACESFilmic";break;case _d:e="AgX";break;case vd:e="Neutral";break;case yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jl=new F;function z2(){re.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),t=jl.y.toFixed(4),e=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function B2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Pa(i){return i!==""}function ep(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var V2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(i){return i.replace(V2,G2)}var H2=new Map;function G2(i,t){let e=Kt[t];if(e===void 0){let n=H2.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ff(e)}var W2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(i){return i.replace(W2,X2)}function X2(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function sp(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function q2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Z0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ni&&(t="SHADOWMAP_TYPE_VSM"),t}function Y2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case br:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case br:t="ENVMAP_MODE_REFRACTION";break}return t}function J2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ou:t="ENVMAP_BLENDING_MULTIPLY";break;case dd:t="ENVMAP_BLENDING_MIX";break;case pd:t="ENVMAP_BLENDING_ADD";break}return t}function K2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $2(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=q2(e),c=Y2(e),h=Z2(e),f=J2(e),u=K2(e),p=O2(e),m=B2(s),x=r.createProgram(),g,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Pa).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Pa).join(`
`),d.length>0&&(d+=`
`)):(g=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),d=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?Kt.tonemapping_pars_fragment:"",e.toneMapping!==os?F2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,N2("linearToOutputTexel",e.outputColorSpace),z2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),o=ff(o),o=ep(o,e),o=np(o,e),a=ff(a),a=ep(a,e),a=np(a,e),o=ip(o),a=ip(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=b+g+o,M=b+d+a,v=jd(r,r.VERTEX_SHADER,y),T=jd(r,r.FRAGMENT_SHADER,M);r.attachShader(x,v),r.attachShader(x,T),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function _(R){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",D=r.getShaderInfoLog(v)||"",N=r.getShaderInfoLog(T)||"",H=L.trim(),V=D.trim(),j=N.trim(),W=!0,ot=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,v,T);else{let ft=tp(r,v,"vertex"),xt=tp(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+ft+`
`+xt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(V===""||j==="")&&(ot=!1);ot&&(R.diagnostics={runnable:W,programLog:H,vertexShader:{log:V,prefix:g},fragmentShader:{log:j,prefix:d}})}r.deleteShader(v),r.deleteShader(T),E=new go(r,x),S=k2(r,x)}let E;this.getUniforms=function(){return E===void 0&&_(this),E};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(x,I2)),w},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=T,this}var j2=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pf(t),e.set(t,n)),n}},pf=class{constructor(t){this.id=j2++,this.code=t,this.usedTimes=0}};function Q2(i,t,e,n,r,s,o){let a=new ha,l=new df,c=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,w,R,L,D){let N=L.fog,H=D.geometry,V=S.isMeshStandardMaterial?L.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),W=j&&j.mapping===wa?j.image.height:null,ot=m[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ft=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,xt=ft!==void 0?ft.length:0,Ht=0;H.morphAttributes.position!==void 0&&(Ht=1),H.morphAttributes.normal!==void 0&&(Ht=2),H.morphAttributes.color!==void 0&&(Ht=3);let Vt,ue,se,J;if(ot){let he=ki[ot];Vt=he.vertexShader,ue=he.fragmentShader}else Vt=S.vertexShader,ue=S.fragmentShader,l.update(S),se=l.getVertexShaderID(S),J=l.getFragmentShaderID(S);let nt=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),G=D.isInstancedMesh===!0,ut=D.isBatchedMesh===!0,Dt=!!S.map,It=!!S.matcap,I=!!j,ae=!!S.aoMap,Ut=!!S.lightMap,vt=!!S.bumpMap,yt=!!S.normalMap,ne=!!S.displacementMap,bt=!!S.emissiveMap,Xt=!!S.metalnessMap,Ce=!!S.roughnessMap,fe=S.anisotropy>0,P=S.clearcoat>0,A=S.dispersion>0,k=S.iridescence>0,K=S.sheen>0,it=S.transmission>0,Z=fe&&!!S.anisotropyMap,Lt=P&&!!S.clearcoatMap,lt=P&&!!S.clearcoatNormalMap,At=P&&!!S.clearcoatRoughnessMap,Rt=k&&!!S.iridescenceMap,at=k&&!!S.iridescenceThicknessMap,gt=K&&!!S.sheenColorMap,Bt=K&&!!S.sheenRoughnessMap,Pt=!!S.specularMap,pt=!!S.specularColorMap,Jt=!!S.specularIntensityMap,U=it&&!!S.transmissionMap,ct=it&&!!S.thicknessMap,ht=!!S.gradientMap,Mt=!!S.alphaMap,st=S.alphaTest>0,tt=!!S.alphaHash,Tt=!!S.extensions,qt=os;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(qt=i.toneMapping);let Se={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:Vt,fragmentShader:ue,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ut,batchingColor:ut&&D._colorsTexture!==null,instancing:G,instancingColor:G&&D.instanceColor!==null,instancingMorph:G&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:lr,alphaToCoverage:!!S.alphaToCoverage,map:Dt,matcap:It,envMap:I,envMapMode:I&&j.mapping,envMapCubeUVHeight:W,aoMap:ae,lightMap:Ut,bumpMap:vt,normalMap:yt,displacementMap:u&&ne,emissiveMap:bt,normalMapObjectSpace:yt&&S.normalMapType===Ed,normalMapTangentSpace:yt&&S.normalMapType===Td,metalnessMap:Xt,roughnessMap:Ce,anisotropy:fe,anisotropyMap:Z,clearcoat:P,clearcoatMap:Lt,clearcoatNormalMap:lt,clearcoatRoughnessMap:At,dispersion:A,iridescence:k,iridescenceMap:Rt,iridescenceThicknessMap:at,sheen:K,sheenColorMap:gt,sheenRoughnessMap:Bt,specularMap:Pt,specularColorMap:pt,specularIntensityMap:Jt,transmission:it,transmissionMap:U,thicknessMap:ct,gradientMap:ht,opaque:S.transparent===!1&&S.blending===is&&S.alphaToCoverage===!1,alphaMap:Mt,alphaTest:st,alphaHash:tt,combine:S.combine,mapUv:Dt&&x(S.map.channel),aoMapUv:ae&&x(S.aoMap.channel),lightMapUv:Ut&&x(S.lightMap.channel),bumpMapUv:vt&&x(S.bumpMap.channel),normalMapUv:yt&&x(S.normalMap.channel),displacementMapUv:ne&&x(S.displacementMap.channel),emissiveMapUv:bt&&x(S.emissiveMap.channel),metalnessMapUv:Xt&&x(S.metalnessMap.channel),roughnessMapUv:Ce&&x(S.roughnessMap.channel),anisotropyMapUv:Z&&x(S.anisotropyMap.channel),clearcoatMapUv:Lt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&x(S.sheenRoughnessMap.channel),specularMapUv:Pt&&x(S.specularMap.channel),specularColorMapUv:pt&&x(S.specularColorMap.channel),specularIntensityMapUv:Jt&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:ct&&x(S.thicknessMap.channel),alphaMapUv:Mt&&x(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(yt||fe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Dt||Mt),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:B,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Ht,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:Dt&&S.map.isVideoTexture===!0&&re.getTransfer(S.map.colorSpace)===me,decodeVideoTextureEmissive:bt&&S.emissiveMap.isVideoTexture===!0&&re.getTransfer(S.emissiveMap.colorSpace)===me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Fi,flipSided:S.side===yn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Tt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&S.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function d(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)w.push(R),w.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(w,S),y(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function b(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let w=m[S.type],R;if(w){let L=ki[w];R=zd.clone(L.uniforms)}else R=S.uniforms;return R}function v(S,w){let R;for(let L=0,D=h.length;L<D;L++){let N=h[L];if(N.cacheKey===w){R=N,++R.usedTimes;break}}return R===void 0&&(R=new $2(i,w,S,s),h.push(R)),R}function T(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function _(S){l.remove(S)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:M,acquireProgram:v,releaseProgram:T,releaseShaderCache:_,programs:h,dispose:E}}function tb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function eb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function op(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,u,p,m,x,g){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=x,d.group=g),t++,d}function a(f,u,p,m,x,g){let d=o(f,u,p,m,x,g);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):e.push(d)}function l(f,u,p,m,x,g){let d=o(f,u,p,m,x,g);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||eb),n.length>1&&n.sort(u||rp),r.length>1&&r.sort(u||rp)}function h(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function nb(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new op,i.set(n,[o])):r>=s.length?(o=new op,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ib(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new le};break;case"SpotLight":e={position:new F,direction:new F,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function sb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var rb=0;function ob(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ab(i){let t=new ib,e=sb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let r=new F,s=new Pe,o=new Pe;function a(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,m=0,x=0,g=0,d=0,b=0,y=0,M=0,v=0,T=0,_=0;c.sort(ob);for(let S=0,w=c.length;S<w;S++){let R=c[S],L=R.color,D=R.intensity,N=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*D,f+=L.g*D,u+=L.b*D;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],D);_++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,W=e.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=R.shadow.matrix,b++}n.directional[p]=V,p++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(L).multiplyScalar(D),V.distance=N,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[x]=V;let j=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,j.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=j.matrix,R.castShadow){let W=e.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=H,M++}x++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(L).multiplyScalar(D),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=V,g++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let j=R.shadow,W=e.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=V,m++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(D),V.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[d]=V,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==p||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==d||E.numDirectionalShadows!==b||E.numPointShadows!==y||E.numSpotShadows!==M||E.numSpotMaps!==v||E.numLightProbes!==_)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=_,E.directionalLength=p,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=d,E.numDirectionalShadows=b,E.numPointShadows=y,E.numSpotShadows=M,E.numSpotMaps=v,E.numLightProbes=_,n.version=rb++)}function l(c,h){let f=0,u=0,p=0,m=0,x=0,g=h.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){let y=c[d];if(y.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),f++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function ap(i){let t=new ab(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function cb(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new ap(i),t.set(r,[a])):s>=o.length?(a=new ap(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hb=`uniform sampler2D shadow_pass;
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
}`;function ub(i,t,e){let n=new ga,r=new ie,s=new ie,o=new ke,a=new Yc({depthPacking:wd}),l=new Zc,c={},h=e.maxTextureSize,f={[ns]:yn,[yn]:ns,[Fi]:Fi},u=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:lb,fragmentShader:hb}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new ze;m.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tn(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let d=this.type;this.render=function(T,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(rs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=d!==Ni&&this.type===Ni,N=d===Ni&&this.type!==Ni;for(let H=0,V=T.length;H<V;H++){let j=T[H],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let ot=W.getFrameExtents();if(r.multiply(ot),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ot.x),r.x=s.x*ot.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ot.y),r.y=s.y*ot.y,W.mapSize.y=s.y)),W.map===null||D===!0||N===!0){let xt=this.type!==Ni?{minFilter:Bn,magFilter:Bn}:{};W.map!==null&&W.map.dispose(),W.map=new oi(r.x,r.y,xt),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ft=W.getViewportCount();for(let xt=0;xt<ft;xt++){let Ht=W.getViewport(xt);o.set(s.x*Ht.x,s.y*Ht.y,s.x*Ht.z,s.y*Ht.w),L.viewport(o),W.updateMatrices(j,xt),n=W.getFrustum(),M(_,E,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Ni&&b(W,E),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(S,w,R)};function b(T,_){let E=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new oi(r.x,r.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,E,u,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,E,p,x,null)}function y(T,_,E,S){let w=null,R=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)w=R;else if(w=E.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=w.uuid,D=_.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let H=N[D];H===void 0&&(H=w.clone(),N[D]=H,_.addEventListener("dispose",v)),w=H}if(w.visible=_.visible,w.wireframe=_.wireframe,S===Ni?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:f[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=i.properties.get(w);L.light=E}return w}function M(T,_,E,S,w){if(T.visible===!1)return;if(T.layers.test(_.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===Ni)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let D=t.update(T),N=T.material;if(Array.isArray(N)){let H=D.groups;for(let V=0,j=H.length;V<j;V++){let W=H[V],ot=N[W.materialIndex];if(ot&&ot.visible){let ft=y(T,ot,S,w);T.onBeforeShadow(i,T,_,E,D,ft,W),i.renderBufferDirect(E,null,D,ft,T,W),T.onAfterShadow(i,T,_,E,D,ft,W)}}}else if(N.visible){let H=y(T,N,S,w);T.onBeforeShadow(i,T,_,E,D,H,null),i.renderBufferDirect(E,null,D,H,T,null),T.onAfterShadow(i,T,_,E,D,H,null)}}let L=T.children;for(let D=0,N=L.length;D<N;D++)M(L[D],_,E,S,w)}function v(T){T.target.removeEventListener("dispose",v);for(let E in c){let S=c[E],w=T.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var fb={[ol]:al,[cl]:ul,[ll]:fl,[cr]:hl,[al]:ol,[ul]:cl,[fl]:ll,[hl]:cr};function db(i,t){function e(){let U=!1,ct=new ke,ht=null,Mt=new ke(0,0,0,0);return{setMask:function(st){ht!==st&&!U&&(i.colorMask(st,st,st,st),ht=st)},setLocked:function(st){U=st},setClear:function(st,tt,Tt,qt,Se){Se===!0&&(st*=qt,tt*=qt,Tt*=qt),ct.set(st,tt,Tt,qt),Mt.equals(ct)===!1&&(i.clearColor(st,tt,Tt,qt),Mt.copy(ct))},reset:function(){U=!1,ht=null,Mt.set(-1,0,0,0)}}}function n(){let U=!1,ct=!1,ht=null,Mt=null,st=null;return{setReversed:function(tt){if(ct!==tt){let Tt=t.get("EXT_clip_control");tt?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),ct=tt;let qt=st;st=null,this.setClear(qt)}},getReversed:function(){return ct},setTest:function(tt){tt?nt(i.DEPTH_TEST):B(i.DEPTH_TEST)},setMask:function(tt){ht!==tt&&!U&&(i.depthMask(tt),ht=tt)},setFunc:function(tt){if(ct&&(tt=fb[tt]),Mt!==tt){switch(tt){case ol:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case ll:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=tt}},setLocked:function(tt){U=tt},setClear:function(tt){st!==tt&&(ct&&(tt=1-tt),i.clearDepth(tt),st=tt)},reset:function(){U=!1,ht=null,Mt=null,st=null,ct=!1}}}function r(){let U=!1,ct=null,ht=null,Mt=null,st=null,tt=null,Tt=null,qt=null,Se=null;return{setTest:function(he){U||(he?nt(i.STENCIL_TEST):B(i.STENCIL_TEST))},setMask:function(he){ct!==he&&!U&&(i.stencilMask(he),ct=he)},setFunc:function(he,qi,Ci){(ht!==he||Mt!==qi||st!==Ci)&&(i.stencilFunc(he,qi,Ci),ht=he,Mt=qi,st=Ci)},setOp:function(he,qi,Ci){(tt!==he||Tt!==qi||qt!==Ci)&&(i.stencilOp(he,qi,Ci),tt=he,Tt=qi,qt=Ci)},setLocked:function(he){U=he},setClear:function(he){Se!==he&&(i.clearStencil(he),Se=he)},reset:function(){U=!1,ct=null,ht=null,Mt=null,st=null,tt=null,Tt=null,qt=null,Se=null}}}let s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,p=[],m=null,x=!1,g=null,d=null,b=null,y=null,M=null,v=null,T=null,_=new le(0,0,0),E=0,S=!1,w=null,R=null,L=null,D=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=j>=2);let ot=null,ft={},xt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),Vt=new ke().fromArray(xt),ue=new ke().fromArray(Ht);function se(U,ct,ht,Mt){let st=new Uint8Array(4),tt=i.createTexture();i.bindTexture(U,tt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<ht;Tt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(ct+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return tt}let J={};J[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(cr),vt(!1),yt(Uu),nt(i.CULL_FACE),ae(rs);function nt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function B(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function G(U,ct){return f[U]!==ct?(i.bindFramebuffer(U,ct),f[U]=ct,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ct),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function ut(U,ct){let ht=p,Mt=!1;if(U){ht=u.get(ct),ht===void 0&&(ht=[],u.set(ct,ht));let st=U.textures;if(ht.length!==st.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Tt=st.length;tt<Tt;tt++)ht[tt]=i.COLOR_ATTACHMENT0+tt;ht.length=st.length,Mt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(ht)}function Dt(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let It={[Ps]:i.FUNC_ADD,[K0]:i.FUNC_SUBTRACT,[$0]:i.FUNC_REVERSE_SUBTRACT};It[j0]=i.MIN,It[Q0]=i.MAX;let I={[td]:i.ZERO,[ed]:i.ONE,[nd]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(U,ct,ht,Mt,st,tt,Tt,qt,Se,he){if(U===rs){x===!0&&(B(i.BLEND),x=!1);return}if(x===!1&&(nt(i.BLEND),x=!0),U!==J0){if(U!==g||he!==S){if((d!==Ps||M!==Ps)&&(i.blendEquation(i.FUNC_ADD),d=Ps,M=Ps),he)switch(U){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFunc(i.ONE,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,y=null,v=null,T=null,_.set(0,0,0),E=0,g=U,S=he}return}st=st||ct,tt=tt||ht,Tt=Tt||Mt,(ct!==d||st!==M)&&(i.blendEquationSeparate(It[ct],It[st]),d=ct,M=st),(ht!==b||Mt!==y||tt!==v||Tt!==T)&&(i.blendFuncSeparate(I[ht],I[Mt],I[tt],I[Tt]),b=ht,y=Mt,v=tt,T=Tt),(qt.equals(_)===!1||Se!==E)&&(i.blendColor(qt.r,qt.g,qt.b,Se),_.copy(qt),E=Se),g=U,S=!1}function Ut(U,ct){U.side===Fi?B(i.CULL_FACE):nt(i.CULL_FACE);let ht=U.side===yn;ct&&(ht=!ht),vt(ht),U.blending===is&&U.transparent===!1?ae(rs):ae(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let Mt=U.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):B(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(U){w!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),w=U)}function yt(U){U!==q0?(nt(i.CULL_FACE),U!==R&&(U===Uu?i.cullFace(i.BACK):U===Y0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):B(i.CULL_FACE),R=U}function ne(U){U!==L&&(V&&i.lineWidth(U),L=U)}function bt(U,ct,ht){U?(nt(i.POLYGON_OFFSET_FILL),(D!==ct||N!==ht)&&(i.polygonOffset(ct,ht),D=ct,N=ht)):B(i.POLYGON_OFFSET_FILL)}function Xt(U){U?nt(i.SCISSOR_TEST):B(i.SCISSOR_TEST)}function Ce(U){U===void 0&&(U=i.TEXTURE0+H-1),ot!==U&&(i.activeTexture(U),ot=U)}function fe(U,ct,ht){ht===void 0&&(ot===null?ht=i.TEXTURE0+H-1:ht=ot);let Mt=ft[ht];Mt===void 0&&(Mt={type:void 0,texture:void 0},ft[ht]=Mt),(Mt.type!==U||Mt.texture!==ct)&&(ot!==ht&&(i.activeTexture(ht),ot=ht),i.bindTexture(U,ct||J[U]),Mt.type=U,Mt.texture=ct)}function P(){let U=ft[ot];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(U){Vt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Vt.copy(U))}function Bt(U){ue.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ue.copy(U))}function Pt(U,ct){let ht=c.get(ct);ht===void 0&&(ht=new WeakMap,c.set(ct,ht));let Mt=ht.get(U);Mt===void 0&&(Mt=i.getUniformBlockIndex(ct,U.name),ht.set(U,Mt))}function pt(U,ct){let Mt=c.get(ct).get(U);l.get(ct)!==Mt&&(i.uniformBlockBinding(ct,Mt,U.__bindingPointIndex),l.set(ct,Mt))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,ft={},f={},u=new WeakMap,p=[],m=null,x=!1,g=null,d=null,b=null,y=null,M=null,v=null,T=null,_=new le(0,0,0),E=0,S=!1,w=null,R=null,L=null,D=null,N=null,Vt.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:nt,disable:B,bindFramebuffer:G,drawBuffers:ut,useProgram:Dt,setBlending:ae,setMaterial:Ut,setFlipSided:vt,setCullFace:yt,setLineWidth:ne,setPolygonOffset:bt,setScissorTest:Xt,activeTexture:Ce,bindTexture:fe,unbindTexture:P,compressedTexImage2D:A,compressedTexImage3D:k,texImage2D:Rt,texImage3D:at,updateUBOMapping:Pt,uniformBlockBinding:pt,texStorage2D:lt,texStorage3D:At,texSubImage2D:K,texSubImage3D:it,compressedTexSubImage2D:Z,compressedTexSubImage3D:Lt,scissor:gt,viewport:Bt,reset:Jt}}function pb(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,A){return p?new OffscreenCanvas(P,A):aa("canvas")}function x(P,A,k){let K=1,it=fe(P);if((it.width>k||it.height>k)&&(K=k/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(K*it.width),Lt=Math.floor(K*it.height);f===void 0&&(f=m(Z,Lt));let lt=A?m(Z,Lt):f;return lt.width=Z,lt.height=Lt,lt.getContext("2d").drawImage(P,0,0,Z,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Lt+")."),lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function g(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,A,k,K,it=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=A;if(A===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8)),A===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),A===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8)),A===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),A===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),A===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),A===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),A===i.RGBA){let Lt=it?ra:re.getTransfer(K);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=Lt===me?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function M(P,A){let k;return P?A===null||A===Os||A===uo?k=i.DEPTH24_STENCIL8:A===Bi?k=i.DEPTH32F_STENCIL8:A===lo&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Os||A===uo?k=i.DEPTH_COMPONENT24:A===Bi?k=i.DEPTH_COMPONENT32F:A===lo&&(k=i.DEPTH_COMPONENT16),k}function v(P,A){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Bn&&P.minFilter!==Kn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function T(P){let A=P.target;A.removeEventListener("dispose",T),E(A),A.isVideoTexture&&h.delete(A)}function _(P){let A=P.target;A.removeEventListener("dispose",_),w(A)}function E(P){let A=n.get(P);if(A.__webglInit===void 0)return;let k=P.source,K=u.get(k);if(K){let it=K[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(P),Object.keys(K).length===0&&u.delete(k)}n.remove(P)}function S(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let k=P.source,K=u.get(k);delete K[A.__cacheKey],o.memory.textures--}function w(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let it=0;it<A.__webglFramebuffer[K].length;it++)i.deleteFramebuffer(A.__webglFramebuffer[K][it]);else i.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)i.deleteFramebuffer(A.__webglFramebuffer[K]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let k=P.textures;for(let K=0,it=k.length;K<it;K++){let Z=n.get(k[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(k[K])}n.remove(P)}let R=0;function L(){R=0}function D(){let P=R;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),R+=1,P}function N(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function H(P,A){let k=n.get(P);if(P.isVideoTexture&&Xt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,P,A);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+A)}function V(P,A){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){J(k,P,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+A)}function j(P,A){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){J(k,P,A);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+A)}function W(P,A){let k=n.get(P);if(P.version>0&&k.__version!==P.version){nt(k,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+A)}let ot={[no]:i.REPEAT,[Cs]:i.CLAMP_TO_EDGE,[Dc]:i.MIRRORED_REPEAT},ft={[Bn]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[Ta]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[ml]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},xt={[Ad]:i.NEVER,[Dd]:i.ALWAYS,[Cd]:i.LESS,[Zu]:i.LEQUAL,[Rd]:i.EQUAL,[Ld]:i.GEQUAL,[Pd]:i.GREATER,[Id]:i.NOTEQUAL};function Ht(P,A){if(A.type===Bi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Kn||A.magFilter===ml||A.magFilter===Ta||A.magFilter===zi||A.minFilter===Kn||A.minFilter===ml||A.minFilter===Ta||A.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ot[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ot[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ot[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ft[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ft[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,xt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bn||A.minFilter!==Ta&&A.minFilter!==zi||A.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Vt(P,A){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",T));let K=A.source,it=u.get(K);it===void 0&&(it={},u.set(K,it));let Z=N(A);if(Z!==P.__cacheKey){it[Z]===void 0&&(it[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),it[Z].usedTimes++;let Lt=it[P.__cacheKey];Lt!==void 0&&(it[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(A)),P.__cacheKey=Z,P.__webglTexture=it[Z].texture}return k}function ue(P,A,k){return Math.floor(Math.floor(P/k)/A)}function se(P,A,k,K){let Z=P.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,k,K,A.data);else{Z.sort((at,gt)=>at.start-gt.start);let Lt=0;for(let at=1;at<Z.length;at++){let gt=Z[Lt],Bt=Z[at],Pt=gt.start+gt.count,pt=ue(Bt.start,A.width,4),Jt=ue(gt.start,A.width,4);Bt.start<=Pt+1&&pt===Jt&&ue(Bt.start+Bt.count-1,A.width,4)===pt?gt.count=Math.max(gt.count,Bt.start+Bt.count-gt.start):(++Lt,Z[Lt]=Bt)}Z.length=Lt+1;let lt=i.getParameter(i.UNPACK_ROW_LENGTH),At=i.getParameter(i.UNPACK_SKIP_PIXELS),Rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let at=0,gt=Z.length;at<gt;at++){let Bt=Z[at],Pt=Math.floor(Bt.start/4),pt=Math.ceil(Bt.count/4),Jt=Pt%A.width,U=Math.floor(Pt/A.width),ct=pt,ht=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Jt,U,ct,ht,k,K,A.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,At),i.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function J(P,A,k){let K=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=i.TEXTURE_3D);let it=Vt(P,A),Z=A.source;e.bindTexture(K,P.__webglTexture,i.TEXTURE0+k);let Lt=n.get(Z);if(Z.version!==Lt.__version||it===!0){e.activeTexture(i.TEXTURE0+k);let lt=re.getPrimaries(re.workingColorSpace),At=A.colorSpace===as?null:re.getPrimaries(A.colorSpace),Rt=A.colorSpace===as||lt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let at=x(A.image,!1,r.maxTextureSize);at=Ce(A,at);let gt=s.convert(A.format,A.colorSpace),Bt=s.convert(A.type),Pt=y(A.internalFormat,gt,Bt,A.colorSpace,A.isVideoTexture);Ht(K,A);let pt,Jt=A.mipmaps,U=A.isVideoTexture!==!0,ct=Lt.__version===void 0||it===!0,ht=Z.dataReady,Mt=v(A,at);if(A.isDepthTexture)Pt=M(A.format===fo,A.type),ct&&(U?e.texStorage2D(i.TEXTURE_2D,1,Pt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Pt,at.width,at.height,0,gt,Bt,null));else if(A.isDataTexture)if(Jt.length>0){U&&ct&&e.texStorage2D(i.TEXTURE_2D,Mt,Pt,Jt[0].width,Jt[0].height);for(let st=0,tt=Jt.length;st<tt;st++)pt=Jt[st],U?ht&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,Bt,pt.data):e.texImage2D(i.TEXTURE_2D,st,Pt,pt.width,pt.height,0,gt,Bt,pt.data);A.generateMipmaps=!1}else U?(ct&&e.texStorage2D(i.TEXTURE_2D,Mt,Pt,at.width,at.height),ht&&se(A,at,gt,Bt)):e.texImage2D(i.TEXTURE_2D,0,Pt,at.width,at.height,0,gt,Bt,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){U&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Pt,Jt[0].width,Jt[0].height,at.depth);for(let st=0,tt=Jt.length;st<tt;st++)if(pt=Jt[st],A.format!==ci)if(gt!==null)if(U){if(ht)if(A.layerUpdates.size>0){let Tt=ef(pt.width,pt.height,A.format,A.type);for(let qt of A.layerUpdates){let Se=pt.data.subarray(qt*Tt/pt.data.BYTES_PER_ELEMENT,(qt+1)*Tt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,qt,pt.width,pt.height,1,gt,Se)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,at.depth,gt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Pt,pt.width,pt.height,at.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,at.depth,gt,Bt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Pt,pt.width,pt.height,at.depth,0,gt,Bt,pt.data)}else{U&&ct&&e.texStorage2D(i.TEXTURE_2D,Mt,Pt,Jt[0].width,Jt[0].height);for(let st=0,tt=Jt.length;st<tt;st++)pt=Jt[st],A.format!==ci?gt!==null?U?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Pt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ht&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,Bt,pt.data):e.texImage2D(i.TEXTURE_2D,st,Pt,pt.width,pt.height,0,gt,Bt,pt.data)}else if(A.isDataArrayTexture)if(U){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Pt,at.width,at.height,at.depth),ht)if(A.layerUpdates.size>0){let st=ef(at.width,at.height,A.format,A.type);for(let tt of A.layerUpdates){let Tt=at.data.subarray(tt*st/at.data.BYTES_PER_ELEMENT,(tt+1)*st/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,gt,Bt,Tt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,gt,Bt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,at.width,at.height,at.depth,0,gt,Bt,at.data);else if(A.isData3DTexture)U?(ct&&e.texStorage3D(i.TEXTURE_3D,Mt,Pt,at.width,at.height,at.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,gt,Bt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,at.width,at.height,at.depth,0,gt,Bt,at.data);else if(A.isFramebufferTexture){if(ct)if(U)e.texStorage2D(i.TEXTURE_2D,Mt,Pt,at.width,at.height);else{let st=at.width,tt=at.height;for(let Tt=0;Tt<Mt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Pt,st,tt,0,gt,Bt,null),st>>=1,tt>>=1}}else if(Jt.length>0){if(U&&ct){let st=fe(Jt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Pt,st.width,st.height)}for(let st=0,tt=Jt.length;st<tt;st++)pt=Jt[st],U?ht&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,gt,Bt,pt):e.texImage2D(i.TEXTURE_2D,st,Pt,gt,Bt,pt);A.generateMipmaps=!1}else if(U){if(ct){let st=fe(at);e.texStorage2D(i.TEXTURE_2D,Mt,Pt,st.width,st.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Bt,at)}else e.texImage2D(i.TEXTURE_2D,0,Pt,gt,Bt,at);g(A)&&d(K),Lt.__version=Z.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function nt(P,A,k){if(A.image.length!==6)return;let K=Vt(P,A),it=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);let Z=n.get(it);if(it.version!==Z.__version||K===!0){e.activeTexture(i.TEXTURE0+k);let Lt=re.getPrimaries(re.workingColorSpace),lt=A.colorSpace===as?null:re.getPrimaries(A.colorSpace),At=A.colorSpace===as||Lt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Rt=A.isCompressedTexture||A.image[0].isCompressedTexture,at=A.image[0]&&A.image[0].isDataTexture,gt=[];for(let tt=0;tt<6;tt++)!Rt&&!at?gt[tt]=x(A.image[tt],!0,r.maxCubemapSize):gt[tt]=at?A.image[tt].image:A.image[tt],gt[tt]=Ce(A,gt[tt]);let Bt=gt[0],Pt=s.convert(A.format,A.colorSpace),pt=s.convert(A.type),Jt=y(A.internalFormat,Pt,pt,A.colorSpace),U=A.isVideoTexture!==!0,ct=Z.__version===void 0||K===!0,ht=it.dataReady,Mt=v(A,Bt);Ht(i.TEXTURE_CUBE_MAP,A);let st;if(Rt){U&&ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Jt,Bt.width,Bt.height);for(let tt=0;tt<6;tt++){st=gt[tt].mipmaps;for(let Tt=0;Tt<st.length;Tt++){let qt=st[Tt];A.format!==ci?Pt!==null?U?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt,0,0,qt.width,qt.height,Pt,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt,Jt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt,0,0,qt.width,qt.height,Pt,pt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt,Jt,qt.width,qt.height,0,Pt,pt,qt.data)}}}else{if(st=A.mipmaps,U&&ct){st.length>0&&Mt++;let tt=fe(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Jt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,gt[tt].width,gt[tt].height,Pt,pt,gt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Jt,gt[tt].width,gt[tt].height,0,Pt,pt,gt[tt].data);for(let Tt=0;Tt<st.length;Tt++){let Se=st[Tt].image[tt].image;U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt+1,0,0,Se.width,Se.height,Pt,pt,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt+1,Jt,Se.width,Se.height,0,Pt,pt,Se.data)}}else{U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Pt,pt,gt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Jt,Pt,pt,gt[tt]);for(let Tt=0;Tt<st.length;Tt++){let qt=st[Tt];U?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt+1,0,0,Pt,pt,qt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt+1,Jt,Pt,pt,qt.image[tt])}}}g(A)&&d(i.TEXTURE_CUBE_MAP),Z.__version=it.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function B(P,A,k,K,it,Z){let Lt=s.convert(k.format,k.colorSpace),lt=s.convert(k.type),At=y(k.internalFormat,Lt,lt,k.colorSpace),Rt=n.get(A),at=n.get(k);if(at.__renderTarget=A,!Rt.__hasExternalTextures){let gt=Math.max(1,A.width>>Z),Bt=Math.max(1,A.height>>Z);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,At,gt,Bt,A.depth,0,Lt,lt,null):e.texImage2D(it,Z,At,gt,Bt,0,Lt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),bt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,it,at.__webglTexture,0,ne(A)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,it,at.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(P,A,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let K=A.depthTexture,it=K&&K.isDepthTexture?K.type:null,Z=M(A.stencilBuffer,it),Lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=ne(A);bt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Z,A.width,A.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Z,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Z,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,P)}else{let K=A.textures;for(let it=0;it<K.length;it++){let Z=K[it],Lt=s.convert(Z.format,Z.colorSpace),lt=s.convert(Z.type),At=y(Z.internalFormat,Lt,lt,Z.colorSpace),Rt=ne(A);k&&bt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,At,A.width,A.height):bt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,At,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,At,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);let it=K.__webglTexture,Z=ne(A);if(A.depthTexture.format===io)bt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(A.depthTexture.format===fo)bt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Dt(P){let A=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=K}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?ut(A.__webglFramebuffer[0],P):ut(A.__webglFramebuffer,P)}else if(k){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=i.createRenderbuffer(),G(A.__webglDepthbuffer[K],P,!1);else{let it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Z)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),G(A.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(P,A,k){let K=n.get(P);A!==void 0&&B(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Dt(P)}function I(P){let A=P.texture,k=n.get(P),K=n.get(A);P.addEventListener("dispose",_);let it=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Lt=it.length>1;if(Lt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=A.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[lt]=[];for(let At=0;At<A.mipmaps.length;At++)k.__webglFramebuffer[lt][At]=i.createFramebuffer()}else k.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let lt=0;lt<A.mipmaps.length;lt++)k.__webglFramebuffer[lt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let lt=0,At=it.length;lt<At;lt++){let Rt=n.get(it[lt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&bt(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let lt=0;lt<it.length;lt++){let At=it[lt];k.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[lt]);let Rt=s.convert(At.format,At.colorSpace),at=s.convert(At.type),gt=y(At.internalFormat,Rt,at,At.colorSpace,P.isXRRenderTarget===!0),Bt=ne(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,gt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,k.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),G(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,A);for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0)for(let At=0;At<A.mipmaps.length;At++)B(k.__webglFramebuffer[lt][At],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,At);else B(k.__webglFramebuffer[lt],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(A)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let lt=0,At=it.length;lt<At;lt++){let Rt=it[lt],at=n.get(Rt),gt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,at.__webglTexture),Ht(gt,Rt),B(k.__webglFramebuffer,P,Rt,i.COLOR_ATTACHMENT0+lt,gt,0),g(Rt)&&d(gt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,K.__webglTexture),Ht(lt,A),A.mipmaps&&A.mipmaps.length>0)for(let At=0;At<A.mipmaps.length;At++)B(k.__webglFramebuffer[At],P,A,i.COLOR_ATTACHMENT0,lt,At);else B(k.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,lt,0);g(A)&&d(lt),e.unbindTexture()}P.depthBuffer&&Dt(P)}function ae(P){let A=P.textures;for(let k=0,K=A.length;k<K;k++){let it=A[k];if(g(it)){let Z=b(P),Lt=n.get(it).__webglTexture;e.bindTexture(Z,Lt),d(Z),e.unbindTexture()}}}let Ut=[],vt=[];function yt(P){if(P.samples>0){if(bt(P)===!1){let A=P.textures,k=P.width,K=P.height,it=i.COLOR_BUFFER_BIT,Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(P),lt=A.length>1;if(lt)for(let Rt=0;Rt<A.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let At=P.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Rt=0;Rt<A.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);let at=n.get(A[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,k,K,0,0,k,K,it,i.NEAREST),l===!0&&(Ut.length=0,vt.length=0,Ut.push(i.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ut.push(Z),vt.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,vt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Rt=0;Rt<A.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);let at=n.get(A[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ne(P){return Math.min(r.maxSamples,P.samples)}function bt(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Xt(P){let A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Ce(P,A){let k=P.colorSpace,K=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==lr&&k!==as&&(re.getTransfer(k)===me?(K!==ci||it!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),A}function fe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=It,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=B,this.useMultisampledRTT=bt}function mb(i,t){function e(n,r=as){let s,o=re.getTransfer(r);if(n===Oi)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ku)return i.BYTE;if(n===Vu)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===Os)return i.UNSIGNED_INT;if(n===Bi)return i.FLOAT;if(n===ho)return i.HALF_FLOAT;if(n===Wu)return i.ALPHA;if(n===Xu)return i.RGB;if(n===ci)return i.RGBA;if(n===io)return i.DEPTH_COMPONENT;if(n===fo)return i.DEPTH_STENCIL;if(n===qu)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===Yu)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===Ea||n===Aa||n===Ca||n===Ra)if(o===me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===Sl||n===wl||n===Tl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ml)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Al||n===Cl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===El||n===Al)return o===me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Cl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===zl||n===Ol||n===Bl||n===kl||n===Vl||n===Hl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Rl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Wl||n===Xl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Gl)return o===me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===Jl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ql)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===uo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xb=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ve({vertexShader:gb,fragmentShader:xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tn(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gf=class extends ss{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new mf,d={},b=e.getContextAttributes(),y=null,M=null,v=[],T=[],_=new ie,E=null,S=new Qe;S.viewport=new ke;let w=new Qe;w.viewport=new ke;let R=[S,w],L=new rl,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=v[J];return nt===void 0&&(nt=new oo,v[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=v[J];return nt===void 0&&(nt=new oo,v[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=v[J];return nt===void 0&&(nt=new oo,v[J]=nt),nt.getHandSpace()};function H(J){let nt=T.indexOf(J.inputSource);if(nt===-1)return;let B=v[nt];B!==void 0&&(B.update(J.inputSource,J.frame,c||o),B.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",j);for(let J=0;J<v.length;J++){let nt=T[J];nt!==null&&(T[J]=null,v[J].disconnect(nt))}D=null,N=null,g.reset();for(let J in d)delete d[J];t.setRenderTarget(y),p=null,u=null,f=null,r=null,M=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",V),r.addEventListener("inputsourceschange",j),b.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,G=null,ut=null;b.depth&&(ut=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B=b.stencil?fo:io,G=b.stencil?uo:Os);let Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Dt),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new oi(u.textureWidth,u.textureHeight,{format:ci,type:Oi,depthTexture:new xa(u.textureWidth,u.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let B={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,B),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new oi(p.framebufferWidth,p.framebufferHeight,{format:ci,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(J){for(let nt=0;nt<J.removed.length;nt++){let B=J.removed[nt],G=T.indexOf(B);G>=0&&(T[G]=null,v[G].disconnect(B))}for(let nt=0;nt<J.added.length;nt++){let B=J.added[nt],G=T.indexOf(B);if(G===-1){for(let Dt=0;Dt<v.length;Dt++)if(Dt>=T.length){T.push(B),G=Dt;break}else if(T[Dt]===null){T[Dt]=B,G=Dt;break}if(G===-1)break}let ut=v[G];ut&&ut.connect(B)}}let W=new F,ot=new F;function ft(J,nt,B){W.setFromMatrixPosition(nt.matrixWorld),ot.setFromMatrixPosition(B.matrixWorld);let G=W.distanceTo(ot),ut=nt.projectionMatrix.elements,Dt=B.projectionMatrix.elements,It=ut[14]/(ut[10]-1),I=ut[14]/(ut[10]+1),ae=(ut[9]+1)/ut[5],Ut=(ut[9]-1)/ut[5],vt=(ut[8]-1)/ut[0],yt=(Dt[8]+1)/Dt[0],ne=It*vt,bt=It*yt,Xt=G/(-vt+yt),Ce=Xt*-vt;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ce),J.translateZ(Xt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ut[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let fe=It+Xt,P=I+Xt,A=ne-Ce,k=bt+(G-Ce),K=ae*I/P*fe,it=Ut*I/P*fe;J.projectionMatrix.makePerspective(A,k,K,it,fe,P),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function xt(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let nt=J.near,B=J.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(B=g.depthFar)),L.near=w.near=S.near=nt,L.far=w.far=S.far=B,(D!==L.near||N!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,N=L.far),L.layers.mask=J.layers.mask|6,S.layers.mask=L.layers.mask&3,w.layers.mask=L.layers.mask&5;let G=J.parent,ut=L.cameras;xt(L,G);for(let Dt=0;Dt<ut.length;Dt++)xt(ut[Dt],G);ut.length===2?ft(L,S,w):L.projectionMatrix.copy(S.projectionMatrix),Ht(J,L,G)};function Ht(J,nt,B){B===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(B.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Fc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return d[J]};let Vt=null;function ue(J,nt){if(h=nt.getViewerPose(c||o),m=nt,h!==null){let B=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let G=!1;B.length!==L.cameras.length&&(L.cameras.length=0,G=!0);for(let I=0;I<B.length;I++){let ae=B[I],Ut=null;if(p!==null)Ut=p.getViewport(ae);else{let yt=f.getViewSubImage(u,ae);Ut=yt.viewport,I===0&&(t.setRenderTargetTextures(M,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(M))}let vt=R[I];vt===void 0&&(vt=new Qe,vt.layers.enable(I),vt.viewport=new ke,R[I]=vt),vt.matrix.fromArray(ae.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(ae.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),I===0&&(L.matrix.copy(vt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),G===!0&&L.cameras.push(vt)}let ut=r.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let I=f.getDepthInformation(B[0]);I&&I.isValid&&I.texture&&g.init(I,r.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let I=0;I<B.length;I++){let ae=B[I].camera;if(ae){let Ut=d[ae];Ut||(Ut=new ba,d[ae]=Ut);let vt=f.getCameraImage(ae);Ut.sourceTexture=vt}}}}for(let B=0;B<v.length;B++){let G=T[B],ut=v[B];G!==null&&ut!==void 0&&ut.update(G,nt,c||o)}Vt&&Vt(J,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}let se=new cp;se.setAnimationLoop(ue),this.setAnimationLoop=function(J){Vt=J},this.dispose=function(){}}},vr=new ai,bb=new Pe;function yb(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,ju(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,b,y,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),f(g,d)):d.isMeshPhongMaterial?(s(g,d),h(g,d)):d.isMeshStandardMaterial?(s(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,M)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),x(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,b,y):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===yn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===yn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let b=t.get(d),y=b.envMap,M=b.envMapRotation;y&&(g.envMap.value=y,vr.copy(M),vr.x*=-1,vr.y*=-1,vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),g.envMapRotation.value.setFromMatrix4(bb.makeRotationFromEuler(vr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,b,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*b,g.scale.value=y*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,b){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===yn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let b=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function _b(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let M=y.program;n.uniformBlockBinding(b,M)}function c(b,y){let M=r[b.id];M===void 0&&(m(b),M=h(b),r[b.id]=M,b.addEventListener("dispose",g));let v=y.program;n.updateUBOMapping(b,v);let T=t.render.frame;s[b.id]!==T&&(u(b),s[b.id]=T)}function h(b){let y=f();b.__bindingPointIndex=y;let M=i.createBuffer(),v=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let y=r[b.id],M=b.uniforms,v=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,_=M.length;T<_;T++){let E=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,w=E.length;S<w;S++){let R=E[S];if(p(R,T,S,v)===!0){let L=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],N=0;for(let H=0;H<D.length;H++){let V=D[H],j=x(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,L+N,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,y,M,v){let T=b.value,_=y+"_"+M;if(v[_]===void 0)return typeof T=="number"||typeof T=="boolean"?v[_]=T:v[_]=T.clone(),!0;{let E=v[_];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return v[_]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function m(b){let y=b.uniforms,M=0,v=16;for(let _=0,E=y.length;_<E;_++){let S=Array.isArray(y[_])?y[_]:[y[_]];for(let w=0,R=S.length;w<R;w++){let L=S[w],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,H=D.length;N<H;N++){let V=D[N],j=x(V),W=M%v,ot=W%j.boundary,ft=W+ot;M+=ot,ft!==0&&v-ft<j.storage&&(M+=v-ft),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=j.storage}}}let T=M%v;return T>0&&(M+=v-T),b.__size=M,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){let y=b.target;y.removeEventListener("dispose",g);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var th=class{constructor(t={}){let{canvas:e=Ud(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,d=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,v=!1;this._outputColorSpace=Jn;let T=0,_=0,E=null,S=-1,w=null,R=new ke,L=new ke,D=null,N=new le(0),H=0,V=e.width,j=e.height,W=1,ot=null,ft=null,xt=new ke(0,0,V,j),Ht=new ke(0,0,V,j),Vt=!1,ue=new ga,se=!1,J=!1,nt=new Pe,B=new F,G=new ke,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function It(){return E===null?W:1}let I=n;function ae(C,z){return e.getContext(C,z)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",st,!1),I===null){let z="webgl2";if(I=ae(z,C),I===null)throw ae(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ut,vt,yt,ne,bt,Xt,Ce,fe,P,A,k,K,it,Z,Lt,lt,At,Rt,at,gt,Bt,Pt,pt,Jt;function U(){Ut=new Ox(I),Ut.init(),Pt=new mb(I,Ut),vt=new Ix(I,Ut,t,Pt),yt=new db(I,Ut),vt.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),ne=new Vx(I),bt=new tb,Xt=new pb(I,Ut,yt,bt,vt,Pt,ne),Ce=new Dx(M),fe=new zx(M),P=new Ym(I),pt=new Rx(I,P),A=new Bx(I,P,ne,pt),k=new Gx(I,A,P,ne),at=new Hx(I,vt,Xt),lt=new Lx(bt),K=new Q2(M,Ce,fe,Ut,vt,pt,lt),it=new yb(M,bt),Z=new nb,Lt=new cb(Ut),Rt=new Cx(M,Ce,fe,yt,k,p,l),At=new ub(M,k,vt),Jt=new _b(I,ne,vt,yt),gt=new Px(I,Ut,ne),Bt=new kx(I,Ut,ne),ne.programs=K.programs,M.capabilities=vt,M.extensions=Ut,M.properties=bt,M.renderLists=Z,M.shadowMap=At,M.state=yt,M.info=ne}U();let ct=new gf(M,I);this.xr=ct,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=Ut.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ut.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(V,j,!1))},this.getSize=function(C){return C.set(V,j)},this.setSize=function(C,z,q=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,j=z,e.width=Math.floor(C*W),e.height=Math.floor(z*W),q===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(V*W,j*W).floor()},this.setDrawingBufferSize=function(C,z,q){V=C,j=z,W=q,e.width=Math.floor(C*q),e.height=Math.floor(z*q),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(xt)},this.setViewport=function(C,z,q,Y){C.isVector4?xt.set(C.x,C.y,C.z,C.w):xt.set(C,z,q,Y),yt.viewport(R.copy(xt).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(Ht)},this.setScissor=function(C,z,q,Y){C.isVector4?Ht.set(C.x,C.y,C.z,C.w):Ht.set(C,z,q,Y),yt.scissor(L.copy(Ht).multiplyScalar(W).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){yt.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){ot=C},this.setTransparentSort=function(C){ft=C},this.getClearColor=function(C){return C.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,q=!0){let Y=0;if(C){let O=!1;if(E!==null){let rt=E.texture.format;O=rt===vl||rt===_l||rt===yl}if(O){let rt=E.texture.type,mt=rt===Oi||rt===Os||rt===lo||rt===uo||rt===xl||rt===bl,St=Rt.getClearColor(),_t=Rt.getClearAlpha(),Ot=St.r,kt=St.g,Nt=St.b;mt?(m[0]=Ot,m[1]=kt,m[2]=Nt,m[3]=_t,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Ot,x[1]=kt,x[2]=Nt,x[3]=_t,I.clearBufferiv(I.COLOR,0,x))}else Y|=I.COLOR_BUFFER_BIT}z&&(Y|=I.DEPTH_BUFFER_BIT),q&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Rt.dispose(),Z.dispose(),Lt.dispose(),bt.dispose(),Ce.dispose(),fe.dispose(),k.dispose(),pt.dispose(),Jt.dispose(),K.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ci),ct.removeEventListener("sessionend",Nf),qs.stop()};function ht(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let C=ne.autoReset,z=At.enabled,q=At.autoUpdate,Y=At.needsUpdate,O=At.type;U(),ne.autoReset=C,At.enabled=z,At.autoUpdate=q,At.needsUpdate=Y,At.type=O}function st(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){let z=C.target;z.removeEventListener("dispose",tt),Tt(z)}function Tt(C){qt(C),bt.remove(C)}function qt(C){let z=bt.get(C).programs;z!==void 0&&(z.forEach(function(q){K.releaseProgram(q)}),C.isShaderMaterial&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,q,Y,O,rt){z===null&&(z=ut);let mt=O.isMesh&&O.matrixWorld.determinant()<0,St=qp(C,z,q,Y,O);yt.setMaterial(Y,mt);let _t=q.index,Ot=1;if(Y.wireframe===!0){if(_t=A.getWireframeAttribute(q),_t===void 0)return;Ot=2}let kt=q.drawRange,Nt=q.attributes.position,Qt=kt.start*Ot,ge=(kt.start+kt.count)*Ot;rt!==null&&(Qt=Math.max(Qt,rt.start*Ot),ge=Math.min(ge,(rt.start+rt.count)*Ot)),_t!==null?(Qt=Math.max(Qt,0),ge=Math.min(ge,_t.count)):Nt!=null&&(Qt=Math.max(Qt,0),ge=Math.min(ge,Nt.count));let Be=ge-Qt;if(Be<0||Be===1/0)return;pt.setup(O,Y,St,q,_t);let Te,ye=gt;if(_t!==null&&(Te=P.get(_t),ye=Bt,ye.setIndex(Te)),O.isMesh)Y.wireframe===!0?(yt.setLineWidth(Y.wireframeLinewidth*It()),ye.setMode(I.LINES)):ye.setMode(I.TRIANGLES);else if(O.isLine){let zt=Y.linewidth;zt===void 0&&(zt=1),yt.setLineWidth(zt*It()),O.isLineSegments?ye.setMode(I.LINES):O.isLineLoop?ye.setMode(I.LINE_LOOP):ye.setMode(I.LINE_STRIP)}else O.isPoints?ye.setMode(I.POINTS):O.isSprite&&ye.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))ye.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let zt=O._multiDrawStarts,De=O._multiDrawCounts,ce=O._multiDrawCount,Wn=_t?P.get(_t).bytesPerElement:1,Cr=bt.get(Y).currentProgram.getUniforms();for(let Xn=0;Xn<ce;Xn++)Cr.setValue(I,"_gl_DrawID",Xn),ye.render(zt[Xn]/Wn,De[Xn])}else if(O.isInstancedMesh)ye.renderInstances(Qt,Be,O.count);else if(q.isInstancedBufferGeometry){let zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,De=Math.min(q.instanceCount,zt);ye.renderInstances(Qt,Be,De)}else ye.render(Qt,Be)};function Se(C,z,q){C.transparent===!0&&C.side===Fi&&C.forceSinglePass===!1?(C.side=yn,C.needsUpdate=!0,Xa(C,z,q),C.side=ns,C.needsUpdate=!0,Xa(C,z,q),C.side=Fi):Xa(C,z,q)}this.compile=function(C,z,q=null){q===null&&(q=C),d=Lt.get(q),d.init(z),y.push(d),q.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),C!==q&&C.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let Y=new Set;return C.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let rt=O.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){let St=rt[mt];Se(St,q,O),Y.add(St)}else Se(rt,q,O),Y.add(rt)}),d=y.pop(),Y},this.compileAsync=function(C,z,q=null){let Y=this.compile(C,z,q);return new Promise(O=>{function rt(){if(Y.forEach(function(mt){bt.get(mt).currentProgram.isReady()&&Y.delete(mt)}),Y.size===0){O(C);return}setTimeout(rt,10)}Ut.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let he=null;function qi(C){he&&he(C)}function Ci(){qs.stop()}function Nf(){qs.start()}let qs=new cp;qs.setAnimationLoop(qi),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(C){he=C,ct.setAnimationLoop(C),C===null?qs.stop():qs.start()},ct.addEventListener("sessionstart",Ci),ct.addEventListener("sessionend",Nf),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(z),z=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,z,E),d=Lt.get(C,y.length),d.init(z),y.push(d),nt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ue.setFromProjectionMatrix(nt,Mi,z.reversedDepth),J=this.localClippingEnabled,se=lt.init(this.clippingPlanes,J),g=Z.get(C,b.length),g.init(),b.push(g),ct.enabled===!0&&ct.isPresenting===!0){let rt=M.xr.getDepthSensingMesh();rt!==null&&Ch(rt,z,-1/0,M.sortObjects)}Ch(C,z,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ot,ft),Dt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Dt&&Rt.addToRenderList(g,C),this.info.render.frame++,se===!0&&lt.beginShadows();let q=d.state.shadowsArray;At.render(q,C,z),se===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,O=g.transmissive;if(d.setupLights(),z.isArrayCamera){let rt=z.cameras;if(O.length>0)for(let mt=0,St=rt.length;mt<St;mt++){let _t=rt[mt];zf(Y,O,C,_t)}Dt&&Rt.render(C);for(let mt=0,St=rt.length;mt<St;mt++){let _t=rt[mt];Ff(g,C,_t,_t.viewport)}}else O.length>0&&zf(Y,O,C,z),Dt&&Rt.render(C),Ff(g,C,z);E!==null&&_===0&&(Xt.updateMultisampleRenderTarget(E),Xt.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(M,C,z),pt.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(d=y[y.length-1],se===!0&&lt.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Ch(C,z,q,Y){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ue.intersectsSprite(C)){Y&&G.setFromMatrixPosition(C.matrixWorld).applyMatrix4(nt);let mt=k.update(C),St=C.material;St.visible&&g.push(C,mt,St,q,G.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ue.intersectsObject(C))){let mt=k.update(C),St=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),G.copy(C.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),G.copy(mt.boundingSphere.center)),G.applyMatrix4(C.matrixWorld).applyMatrix4(nt)),Array.isArray(St)){let _t=mt.groups;for(let Ot=0,kt=_t.length;Ot<kt;Ot++){let Nt=_t[Ot],Qt=St[Nt.materialIndex];Qt&&Qt.visible&&g.push(C,mt,Qt,q,G.z,Nt)}}else St.visible&&g.push(C,mt,St,q,G.z,null)}}let rt=C.children;for(let mt=0,St=rt.length;mt<St;mt++)Ch(rt[mt],z,q,Y)}function Ff(C,z,q,Y){let O=C.opaque,rt=C.transmissive,mt=C.transparent;d.setupLightsView(q),se===!0&&lt.setGlobalState(M.clippingPlanes,q),Y&&yt.viewport(R.copy(Y)),O.length>0&&Wa(O,z,q),rt.length>0&&Wa(rt,z,q),mt.length>0&&Wa(mt,z,q),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function zf(C,z,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new oi(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?ho:Oi,minFilter:zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let rt=d.state.transmissionRenderTarget[Y.id],mt=Y.viewport||R;rt.setSize(mt.z*M.transmissionResolutionScale,mt.w*M.transmissionResolutionScale);let St=M.getRenderTarget(),_t=M.getActiveCubeFace(),Ot=M.getActiveMipmapLevel();M.setRenderTarget(rt),M.getClearColor(N),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),Dt&&Rt.render(q);let kt=M.toneMapping;M.toneMapping=os;let Nt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),se===!0&&lt.setGlobalState(M.clippingPlanes,Y),Wa(C,q,Y),Xt.updateMultisampleRenderTarget(rt),Xt.updateRenderTargetMipmap(rt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let ge=0,Be=z.length;ge<Be;ge++){let Te=z[ge],ye=Te.object,zt=Te.geometry,De=Te.material,ce=Te.group;if(De.side===Fi&&ye.layers.test(Y.layers)){let Wn=De.side;De.side=yn,De.needsUpdate=!0,Of(ye,q,Y,zt,De,ce),De.side=Wn,De.needsUpdate=!0,Qt=!0}}Qt===!0&&(Xt.updateMultisampleRenderTarget(rt),Xt.updateRenderTargetMipmap(rt))}M.setRenderTarget(St,_t,Ot),M.setClearColor(N,H),Nt!==void 0&&(Y.viewport=Nt),M.toneMapping=kt}function Wa(C,z,q){let Y=z.isScene===!0?z.overrideMaterial:null;for(let O=0,rt=C.length;O<rt;O++){let mt=C[O],St=mt.object,_t=mt.geometry,Ot=mt.group,kt=mt.material;kt.allowOverride===!0&&Y!==null&&(kt=Y),St.layers.test(q.layers)&&Of(St,z,q,_t,kt,Ot)}}function Of(C,z,q,Y,O,rt){C.onBeforeRender(M,z,q,Y,O,rt),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),O.onBeforeRender(M,z,q,Y,C,rt),O.transparent===!0&&O.side===Fi&&O.forceSinglePass===!1?(O.side=yn,O.needsUpdate=!0,M.renderBufferDirect(q,z,Y,O,C,rt),O.side=ns,O.needsUpdate=!0,M.renderBufferDirect(q,z,Y,O,C,rt),O.side=Fi):M.renderBufferDirect(q,z,Y,O,C,rt),C.onAfterRender(M,z,q,Y,O,rt)}function Xa(C,z,q){z.isScene!==!0&&(z=ut);let Y=bt.get(C),O=d.state.lights,rt=d.state.shadowsArray,mt=O.state.version,St=K.getParameters(C,O.state,rt,z,q),_t=K.getProgramCacheKey(St),Ot=Y.programs;Y.environment=C.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(C.isMeshStandardMaterial?fe:Ce).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ot===void 0&&(C.addEventListener("dispose",tt),Ot=new Map,Y.programs=Ot);let kt=Ot.get(_t);if(kt!==void 0){if(Y.currentProgram===kt&&Y.lightsStateVersion===mt)return kf(C,St),kt}else St.uniforms=K.getUniforms(C),C.onBeforeCompile(St,M),kt=K.acquireProgram(St,_t),Ot.set(_t,kt),Y.uniforms=St.uniforms;let Nt=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Nt.clippingPlanes=lt.uniform),kf(C,St),Y.needsLights=Zp(C),Y.lightsStateVersion=mt,Y.needsLights&&(Nt.ambientLightColor.value=O.state.ambient,Nt.lightProbe.value=O.state.probe,Nt.directionalLights.value=O.state.directional,Nt.directionalLightShadows.value=O.state.directionalShadow,Nt.spotLights.value=O.state.spot,Nt.spotLightShadows.value=O.state.spotShadow,Nt.rectAreaLights.value=O.state.rectArea,Nt.ltc_1.value=O.state.rectAreaLTC1,Nt.ltc_2.value=O.state.rectAreaLTC2,Nt.pointLights.value=O.state.point,Nt.pointLightShadows.value=O.state.pointShadow,Nt.hemisphereLights.value=O.state.hemi,Nt.directionalShadowMap.value=O.state.directionalShadowMap,Nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Nt.spotShadowMap.value=O.state.spotShadowMap,Nt.spotLightMatrix.value=O.state.spotLightMatrix,Nt.spotLightMap.value=O.state.spotLightMap,Nt.pointShadowMap.value=O.state.pointShadowMap,Nt.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=kt,Y.uniformsList=null,kt}function Bf(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=go.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function kf(C,z){let q=bt.get(C);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function qp(C,z,q,Y,O){z.isScene!==!0&&(z=ut),Xt.resetTextureUnits();let rt=z.fog,mt=Y.isMeshStandardMaterial?z.environment:null,St=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:lr,_t=(Y.isMeshStandardMaterial?fe:Ce).get(Y.envMap||mt),Ot=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,kt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Nt=!!q.morphAttributes.position,Qt=!!q.morphAttributes.normal,ge=!!q.morphAttributes.color,Be=os;Y.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Be=M.toneMapping);let Te=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ye=Te!==void 0?Te.length:0,zt=bt.get(Y),De=d.state.lights;if(se===!0&&(J===!0||C!==w)){let An=C===w&&Y.id===S;lt.setState(Y,C,An)}let ce=!1;Y.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==De.state.version||zt.outputColorSpace!==St||O.isBatchedMesh&&zt.batching===!1||!O.isBatchedMesh&&zt.batching===!0||O.isBatchedMesh&&zt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&zt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&zt.instancing===!1||!O.isInstancedMesh&&zt.instancing===!0||O.isSkinnedMesh&&zt.skinning===!1||!O.isSkinnedMesh&&zt.skinning===!0||O.isInstancedMesh&&zt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&zt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&zt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&zt.instancingMorph===!1&&O.morphTexture!==null||zt.envMap!==_t||Y.fog===!0&&zt.fog!==rt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==lt.numPlanes||zt.numIntersection!==lt.numIntersection)||zt.vertexAlphas!==Ot||zt.vertexTangents!==kt||zt.morphTargets!==Nt||zt.morphNormals!==Qt||zt.morphColors!==ge||zt.toneMapping!==Be||zt.morphTargetsCount!==ye)&&(ce=!0):(ce=!0,zt.__version=Y.version);let Wn=zt.currentProgram;ce===!0&&(Wn=Xa(Y,z,O));let Cr=!1,Xn=!1,To=!1,Ue=Wn.getUniforms(),ei=zt.uniforms;if(yt.useProgram(Wn.program)&&(Cr=!0,Xn=!0,To=!0),Y.id!==S&&(S=Y.id,Xn=!0),Cr||w!==C){yt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ue.setValue(I,"projectionMatrix",C.projectionMatrix),Ue.setValue(I,"viewMatrix",C.matrixWorldInverse);let Un=Ue.map.cameraPosition;Un!==void 0&&Un.setValue(I,B.setFromMatrixPosition(C.matrixWorld)),vt.logarithmicDepthBuffer&&Ue.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ue.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Xn=!0,To=!0)}if(O.isSkinnedMesh){Ue.setOptional(I,O,"bindMatrix"),Ue.setOptional(I,O,"bindMatrixInverse");let An=O.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Ue.setValue(I,"boneTexture",An.boneTexture,Xt))}O.isBatchedMesh&&(Ue.setOptional(I,O,"batchingTexture"),Ue.setValue(I,"batchingTexture",O._matricesTexture,Xt),Ue.setOptional(I,O,"batchingIdTexture"),Ue.setValue(I,"batchingIdTexture",O._indirectTexture,Xt),Ue.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&Ue.setValue(I,"batchingColorTexture",O._colorsTexture,Xt));let ni=q.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&at.update(O,q,Wn),(Xn||zt.receiveShadow!==O.receiveShadow)&&(zt.receiveShadow=O.receiveShadow,Ue.setValue(I,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ei.envMap.value=_t,ei.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(ei.envMapIntensity.value=z.environmentIntensity),Xn&&(Ue.setValue(I,"toneMappingExposure",M.toneMappingExposure),zt.needsLights&&Yp(ei,To),rt&&Y.fog===!0&&it.refreshFogUniforms(ei,rt),it.refreshMaterialUniforms(ei,Y,W,j,d.state.transmissionRenderTarget[C.id]),go.upload(I,Bf(zt),ei,Xt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(go.upload(I,Bf(zt),ei,Xt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ue.setValue(I,"center",O.center),Ue.setValue(I,"modelViewMatrix",O.modelViewMatrix),Ue.setValue(I,"normalMatrix",O.normalMatrix),Ue.setValue(I,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let An=Y.uniformsGroups;for(let Un=0,Rh=An.length;Un<Rh;Un++){let Ys=An[Un];Jt.update(Ys,Wn),Jt.bind(Ys,Wn)}}return Wn}function Yp(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Zp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,z,q){let Y=bt.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),bt.get(C.texture).__webglTexture=z,bt.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let q=bt.get(C);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0};let Jp=I.createFramebuffer();this.setRenderTarget=function(C,z=0,q=0){E=C,T=z,_=q;let Y=!0,O=null,rt=!1,mt=!1;if(C){let _t=bt.get(C);if(_t.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(_t.__webglFramebuffer===void 0)Xt.setupRenderTarget(C);else if(_t.__hasExternalTextures)Xt.rebindTextures(C,bt.get(C.texture).__webglTexture,bt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Nt=C.depthTexture;if(_t.__boundDepthTexture!==Nt){if(Nt!==null&&bt.has(Nt)&&(C.width!==Nt.image.width||C.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(C)}}let Ot=C.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);let kt=bt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(kt[z])?O=kt[z][q]:O=kt[z],rt=!0):C.samples>0&&Xt.useMultisampledRTT(C)===!1?O=bt.get(C).__webglMultisampledFramebuffer:Array.isArray(kt)?O=kt[q]:O=kt,R.copy(C.viewport),L.copy(C.scissor),D=C.scissorTest}else R.copy(xt).multiplyScalar(W).floor(),L.copy(Ht).multiplyScalar(W).floor(),D=Vt;if(q!==0&&(O=Jp),yt.bindFramebuffer(I.FRAMEBUFFER,O)&&Y&&yt.drawBuffers(C,O),yt.viewport(R),yt.scissor(L),yt.setScissorTest(D),rt){let _t=bt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,_t.__webglTexture,q)}else if(mt){let _t=z;for(let Ot=0;Ot<C.textures.length;Ot++){let kt=bt.get(C.textures[Ot]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ot,kt.__webglTexture,q,_t)}}else if(C!==null&&q!==0){let _t=bt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(C,z,q,Y,O,rt,mt,St=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&mt!==void 0&&(_t=_t[mt]),_t){yt.bindFramebuffer(I.FRAMEBUFFER,_t);try{let Ot=C.textures[St],kt=Ot.format,Nt=Ot.type;if(!vt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-Y&&q>=0&&q<=C.height-O&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St),I.readPixels(z,q,Y,O,Pt.convert(kt),Pt.convert(Nt),rt))}finally{let Ot=E!==null?bt.get(E).__webglFramebuffer:null;yt.bindFramebuffer(I.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(C,z,q,Y,O,rt,mt,St=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&mt!==void 0&&(_t=_t[mt]),_t)if(z>=0&&z<=C.width-Y&&q>=0&&q<=C.height-O){yt.bindFramebuffer(I.FRAMEBUFFER,_t);let Ot=C.textures[St],kt=Ot.format,Nt=Ot.type;if(!vt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Qt),I.bufferData(I.PIXEL_PACK_BUFFER,rt.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St),I.readPixels(z,q,Y,O,Pt.convert(kt),Pt.convert(Nt),0);let ge=E!==null?bt.get(E).__webglFramebuffer:null;yt.bindFramebuffer(I.FRAMEBUFFER,ge);let Be=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Nd(I,Be,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Qt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,rt),I.deleteBuffer(Qt),I.deleteSync(Be),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,q=0){let Y=Math.pow(2,-q),O=Math.floor(C.image.width*Y),rt=Math.floor(C.image.height*Y),mt=z!==null?z.x:0,St=z!==null?z.y:0;Xt.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,mt,St,O,rt),yt.unbindTexture()};let Kp=I.createFramebuffer(),$p=I.createFramebuffer();this.copyTextureToTexture=function(C,z,q=null,Y=null,O=0,rt=null){rt===null&&(O!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=O,O=0):rt=0);let mt,St,_t,Ot,kt,Nt,Qt,ge,Be,Te=C.isCompressedTexture?C.mipmaps[rt]:C.image;if(q!==null)mt=q.max.x-q.min.x,St=q.max.y-q.min.y,_t=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,kt=q.min.y,Nt=q.isBox3?q.min.z:0;else{let ni=Math.pow(2,-O);mt=Math.floor(Te.width*ni),St=Math.floor(Te.height*ni),C.isDataArrayTexture?_t=Te.depth:C.isData3DTexture?_t=Math.floor(Te.depth*ni):_t=1,Ot=0,kt=0,Nt=0}Y!==null?(Qt=Y.x,ge=Y.y,Be=Y.z):(Qt=0,ge=0,Be=0);let ye=Pt.convert(z.format),zt=Pt.convert(z.type),De;z.isData3DTexture?(Xt.setTexture3D(z,0),De=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Xt.setTexture2DArray(z,0),De=I.TEXTURE_2D_ARRAY):(Xt.setTexture2D(z,0),De=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);let ce=I.getParameter(I.UNPACK_ROW_LENGTH),Wn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Cr=I.getParameter(I.UNPACK_SKIP_PIXELS),Xn=I.getParameter(I.UNPACK_SKIP_ROWS),To=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Te.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Te.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ot),I.pixelStorei(I.UNPACK_SKIP_ROWS,kt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Nt);let Ue=C.isDataArrayTexture||C.isData3DTexture,ei=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let ni=bt.get(C),An=bt.get(z),Un=bt.get(ni.__renderTarget),Rh=bt.get(An.__renderTarget);yt.bindFramebuffer(I.READ_FRAMEBUFFER,Un.__webglFramebuffer),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Rh.__webglFramebuffer);for(let Ys=0;Ys<_t;Ys++)Ue&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(C).__webglTexture,O,Nt+Ys),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(z).__webglTexture,rt,Be+Ys)),I.blitFramebuffer(Ot,kt,mt,St,Qt,ge,mt,St,I.DEPTH_BUFFER_BIT,I.NEAREST);yt.bindFramebuffer(I.READ_FRAMEBUFFER,null),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||C.isRenderTargetTexture||bt.has(C)){let ni=bt.get(C),An=bt.get(z);yt.bindFramebuffer(I.READ_FRAMEBUFFER,Kp),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,$p);for(let Un=0;Un<_t;Un++)Ue?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ni.__webglTexture,O,Nt+Un):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ni.__webglTexture,O),ei?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,An.__webglTexture,rt,Be+Un):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,An.__webglTexture,rt),O!==0?I.blitFramebuffer(Ot,kt,mt,St,Qt,ge,mt,St,I.COLOR_BUFFER_BIT,I.NEAREST):ei?I.copyTexSubImage3D(De,rt,Qt,ge,Be+Un,Ot,kt,mt,St):I.copyTexSubImage2D(De,rt,Qt,ge,Ot,kt,mt,St);yt.bindFramebuffer(I.READ_FRAMEBUFFER,null),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ei?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(De,rt,Qt,ge,Be,mt,St,_t,ye,zt,Te.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(De,rt,Qt,ge,Be,mt,St,_t,ye,Te.data):I.texSubImage3D(De,rt,Qt,ge,Be,mt,St,_t,ye,zt,Te):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,rt,Qt,ge,mt,St,ye,zt,Te.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,rt,Qt,ge,Te.width,Te.height,ye,Te.data):I.texSubImage2D(I.TEXTURE_2D,rt,Qt,ge,mt,St,ye,zt,Te);I.pixelStorei(I.UNPACK_ROW_LENGTH,ce),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Wn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Cr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,To),rt===0&&z.generateMipmaps&&I.generateMipmap(De),yt.unbindTexture()},this.initRenderTarget=function(C){bt.get(C).__webglFramebuffer===void 0&&Xt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Xt.setTextureCube(C,0):C.isData3DTexture?Xt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xt.setTexture2DArray(C,0):Xt.setTexture2D(C,0),yt.unbindTexture()},this.resetState=function(){T=0,_=0,E=null,yt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};function En(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}var Ve=1,sn=2,Q=3,gp=4,et=5,_f=6,wt=7,Ae=8,bo=9,dp=new Ds,vb=new co(.5,10,7),Mb=new ya(.55,0),pp=new pr(.5,.5,1,12),Sb=new jn,wb=new Ns(.38,.12,7,20),Tb=new F(0,1,0),cs=new F,mp=new Gt,bf=new Si,Eb=new ai,Ab=new F,Cb=new F,yf=new Pe,Wt=class{constructor(){$(this,"positions",[]);$(this,"normals",[]);$(this,"color",[]);$(this,"indices",[]);$(this,"uvs",[]);$(this,"root",new Pe)}frame(t,e,n,r,s){let o=this.root;this.root=o.clone().multiply(new Pe().makeRotationY(r).setPosition(t,e,n)),s(),this.root=o}shape(t,e,n,r,s,o,a,l,c=0,h=0,f=0,u=0,p){Number.isNaN(h)||bf.setFromEuler(Eb.set(h,f,u,"YXZ")),yf.compose(Ab.set(e,n,r),bf,Cb.set(s,o,a)).premultiply(this.root),mp.getNormalMatrix(yf);let{position:m,normal:x,uv:g}=t.attributes,d=this.positions.length/3,b=(l>>16)/255,y=(l>>8&255)/255,M=(l&255)/255;for(let v=0;v<m.count;v++)cs.fromBufferAttribute(m,v).applyMatrix4(yf),this.positions.push(cs.x,cs.y,cs.z),cs.fromBufferAttribute(x,v).applyNormalMatrix(mp),this.normals.push(cs.x,cs.y,cs.z),this.color.push(b,y,M,c),p?this.uvs.push(p[0]+g.getX(v)*p[2],p[1]+g.getY(v)*p[3]):this.uvs.push(0,0);if(t.index)for(let v=0;v<t.index.count;v++)this.indices.push(t.index.getX(v)+d);else for(let v=0;v<m.count;v++)this.indices.push(v+d)}b(t,e,n,r,s,o,a,l=0,c=0,h=0,f=0){this.shape(dp,t,e,n,r,s,o,a,l,c,h,f)}s(t,e,n,r,s,o,a,l=0,c=0,h=0,f=0){this.shape(vb,t,e,n,r,s,o,a,l,c,h,f)}r(t,e,n,r,s,o,a,l=0,c=0,h=0,f=0){this.shape(Mb,t,e,n,r,s,o,a,l,c,h,f)}c(t,e,n,r,s,o,a,l=0,c=0,h=0,f=0){this.shape(pp,t,e,n,r,s,o,a,l,c,h,f)}ring(t,e,n,r,s,o,a,l=0,c=0,h=0,f=0){this.shape(wb,t,e,n,r,s,o,a,l,c,h,f)}label(t,e,n,r,s,o,a=0,l=0){this.shape(Sb,t,e,n,r,s,1,16777215,_f,l,a,0,o)}line(t,e,n,r,s=0,o=!1){let a=cs.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=a.length();bf.setFromUnitVectors(Tb,a.normalize()),this.shape(o?dp:pp,(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,n,l,n,r,s,NaN)}panel(t,e,n,r,s,o,a=0){let l=[t,e,n,r].map(f=>new F(...f).applyMatrix4(this.root)),c=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0])).normalize();c.dot(new F(...s).transformDirection(this.root))<0&&(c.negate(),l.reverse());let h=this.positions.length/3;for(let f of l)this.positions.push(f.x,f.y,f.z),this.normals.push(c.x,c.y,c.z),this.color.push((o>>16)/255,(o>>8&255)/255,(o&255)/255,a),this.uvs.push(0,0);this.indices.push(h,h+1,h+2,h,h+2,h+3)}mesh(t){let e=new ze;return e.setAttribute("position",new te(this.positions,3)),e.setAttribute("normal",new te(this.normals,3)),e.setAttribute("coat",new te(this.color,4)),e.setAttribute("uv",new te(this.uvs,2)),e.setIndex(this.indices),new tn(e,t)}};function xp(i=512){let t=bn(714),e=new Uint8Array(i*i*4),n=new Float32Array(i*i);for(let s=4;s<=i;s*=2){let o=Float32Array.from({length:s*s},()=>t()-.5);for(let a=0;a<i*i;a++){let l=a%i*s/i,c=Math.floor(a/i)*s/i,h=Math.floor(l),f=Math.floor(c),u=l-h,p=c-f,m=(h+1)%s,x=(f+1)%s;n[a]+=((o[h+f*s]*(1-u)+o[m+f*s]*u)*(1-p)+(o[h+x*s]*(1-u)+o[m+x*s]*u)*p)*Math.pow(4/s,.44)}}for(let s=0;s<i*i;s++)e[s*4]=Math.max(0,Math.min(255,128+n[s]*154)),e[s*4+1]=t()*255,e[s*4+2]=t()*255,e[s*4+3]=255;let r=new ma(e,i,i);return r.wrapS=r.wrapT=no,r.generateMipmaps=!0,r.minFilter=zi,r.magFilter=Kn,r.needsUpdate=!0,r}function Rb(){let i=En(1024,1024);i.fillStyle="white",i.fillRect(0,0,1024,1024),i.scale(16,16),i.translate(32,36),i.shadowColor="black",i.shadowBlur=18,i.fillStyle="#111";for(let e of Li)i.fillRect(e.x-e.w*.48,e.z-e.d*.48,e.w*.96,e.d*.96);i.shadowBlur=8;for(let e of Li)i.fillRect(e.x-e.w*.44,e.z-e.d*.44,e.w*.88,e.d*.88);let t=new dn(i.canvas);return t.flipY=!1,t}function Pb(){let i=En(512,512);i.fillStyle="#000",i.fillRect(0,0,512,512),i.scale(8,8),i.translate(32,36),i.globalCompositeOperation="lighter";function t(n,r,s,o){let a=i.createRadialGradient(n,r,0,n,r,s);a.addColorStop(0,o),a.addColorStop(.43,o+"95"),a.addColorStop(1,o+"00"),i.fillStyle=a,i.fillRect(n-s,r-s,s*2,s*2)}for(let n of[-17.03,-11.57])for(let r of[-2,6.15])t(n,r,4.9,"#ca7e48");for(let n of[-18.5,-14.25,-10])t(n,2,4.2,"#24b7b1");for(let n of[-6.65,-2.96,.73])t(14.24,n,5.95,"#c58540");for(let n of[-21.25,-16.88,-12.65])for(let r of[12.5,17.7,24.55])t(r,n,5.25,"#5383a3");for(let n of[10.8,14.25,17.7])t(-n,-12,4.3,"#d77443"),t(-n,16,4.1,"#d89e46"),t(n,11,4.1,"#49a573");for(let n of[-1,1]){for(let r of[-14,-7,1,9,15])t(26*n,r,5.1,r>0?"#c5843e":"#406281");t(22.74,-3.2+1.44*n,4.8,"#175388")}for(let n of[11.5,15.9])t(n,6.62,4.56,"#83c5b1"),t(n,15.37,4.21,"#bd813e");for(let n of[-16.52,-12.11])t(n,10.7,4.7,"#dc9e61"),t(n,20.21,4.72,"#6f9ebc"),t(n,24.24,4.1,"#657e92");t(-14.3,7.91,2.4,"#4bacc0"),t(-14.3,7.65,1.21,"#f79841"),t(4.4,5.2,3.25,"#d39e53"),t(-4.9,-21.3,3,"#ab8042");let e=new dn(i.canvas);return e.flipY=!1,e}var Ib=[[6.1,5.6,7.35,8,1.28,.9,.45,0],[-6.1,5.6,-2,9,1.6,.95,.48,0],[6.1,5.6,-10.1,9,1.26,.79,.42,0],[-6.1,5.6,-18.6,9,1.2,.84,.41,0],[-6.1,5.6,15,9,.56,.76,1,0],[6.1,5.6,-26,9,.65,.9,1,0],[-3.65,2,-7.2,8,2.8,.89,.16,1],[4.9,2,18.5,7,2.5,.82,.14,1],[4.35,1.15,5,5,1.28,1.03,.6,0],[-4.9,1.15,-21.4,5,1,.77,.38,0],[8.45,4.2,-3,8,1.62,.21,.085,0],[-8.4,3.65,4,8,.08,1,1.14,0],[0,2,-30.5,6,1.6,.1,.06,0]],Lb=`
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
}`,Db=`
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
    ${Ib.map(([i,t,e,n,r,s,o,a])=>`light+=lamp(vec3(${i},${t},${e}),${n}.0,vec3(${r},${s},${o})${a?"*flick":""},n,v,shine);`).join(`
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
      if(P.x< -27.46){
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
}`;function bp(i,t,e){return new ve({vertexShader:Lb,fragmentShader:Db,uniforms:{noiseMap:{value:t},ao:{value:Rb()},spill:{value:Pb()},atlas:{value:i},mirror:{value:e},reflectOn:{value:1},wet:{value:1},flash:{value:0},hand:{value:0},t:{value:0},pulse:{value:new F}}})}function yp(i){let t=new ve({side:yn,depthWrite:!1,uniforms:{noiseMap:{value:i}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D noiseMap;varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec2 st=d.xz/max(.05,d.y+.18);
      float n=texture2D(noiseMap,st*.18).r+.3*texture2D(noiseMap,st*.58).r;
      vec3 a=mix(vec3(.58,.64,.7),vec3(.073,.115,.2),smoothstep(.0,.95,d.y));
      gl_FragColor=vec4(a*(.74+n*.32),1.);
    }`}),e=new tn(new co(104,32,18),t);return e.renderOrder=-1,e}var Ub={D:"M0 0 H50 L66 14 V104 L51 120 H0Z M23 21 V99 H39 L43 95 V25 L39 21Z",E:"M0 0 H58 V22 H23 V48 H52 V69 H23 V98 H59 V120 H0Z",A:"M13 0 H56 L70 120 H46 L44 95 H24 L22 120 H-1Z M29 74 H41 L36 21 H34Z",C:"M14 0 H52 L66 14 V44 H42 V25 L38 21 H27 L23 25 V95 L27 99 H38 L42 95 V74 H66 V106 L52 120 H14 L0 106 V14Z",U:"M0 0 H23 V94 L28 99 H38 L43 94 V0 H66 V106 L52 120 H14 L0 106Z",R:"M0 0 H52 L66 14 V53 L55 64 L66 74 V120 H43 V80 L37 74 H23 V120 H0Z M23 21 V53 H38 L43 48 V25 L39 21Z",N:"M0 0 H24 L45 66 L43 0 H65 V120 H41 L20 53 L22 120 H0Z",T:"M0 0 H64 V22 H44 V120 H20 V22 H0Z"};function _p(i,t=!1){let e=i.getContext("2d"),n=bn(344);i.width=t?780:1560,i.height=t?403:806,e.scale(t?1.5:3,t?1.5:3);function r(a,l,c){e.save(),e.translate(1,l),e.scale(c,1),e.fillStyle="#eae8d9";for(let h of a)e.fill(new Path2D(Ub[h]),"evenodd"),e.translate(h==="E"?66:h==="A"?77:73,0);e.restore()}r("DEAD",6,1.08),r("CURRENT",137,1.032),e.fillStyle="#ff632e",e.fill(new Path2D("M365 1 H409 L369 49 L399 46 L324 133 L347 74 L320 76Z")),e.globalCompositeOperation="destination-out";for(let a=0;a<(t?6500:35e3);a++){let l=n()*520,c=n()*262;e.fillStyle="rgba(0,0,0,"+(.09+n()**3*.82)+")";let h=n()**7+.15;if(e.fillRect(l,c,h,h*n()*2),a%97===0){e.fillRect(l,c,n()*29,.34);for(let f=0;f<19;f++)e.fillRect(l+n()*11,c+n()*2,.9,.56)}}for(let a=0;a<26;a++){e.strokeStyle="rgba(0,0,0,.68)",e.lineWidth=.4+n()*.7;let l=n()*510,c=n()*247;e.beginPath(),e.moveTo(l,c);for(let h=0;h<6;h++)l+=n()*3-2.5,c+=n()*3,e.lineTo(l,c);e.stroke()}let s=En(160,160),o=s.createImageData(160,160);for(let a=0;a<o.data.length;a+=4){let l=n()*255;o.data[a]=o.data[a+1]=o.data[a+2]=l,o.data[a+3]=255}s.putImageData(o,0,0),document.documentElement.style.setProperty("--grit","url("+s.canvas.toDataURL()+")")}var yo=2369332,nh=4674141,Nb=7565927,vp=3161666,ih=1119771,Fb=new F(0,1,0),Vi=i=>{let t=We(i,0,1);return t*t*(3-2*t)},sh=class{constructor(t,e){$(this,"root",new Re);$(this,"bent");$(this,"open");$(this,"sleeve");$(this,"anchor",new F);$(this,"axis",new F);$(this,"side");this.side=e;let n=s=>{let o=new Wt;o.s(0,0,-.023,.139,.098,.144,yo,wt),o.s(0,.029,-.026,.13,.072,.121,nh,wt),o.b(0,.061,-.023,.062,.008,.05,yo,wt,.04),o.b(-.004*e,.066,-.025,.027,.005,.01,13996864);for(let a=0;a<4;a++){let l=(a-1.5)*.031*e,c=[.88,1,.96,.81][a];if(o.s(l,.04,-.076,.036,.057,.061,ih,wt),o.s(l,.054,-.071,.029,.032,.043,5200225,0,-.24),s)o.s(l,.009,-.091,.036,.091*c,.051,yo,wt,-.13),o.s(l,-.035,-.074,.035,.038,.067,nh,wt,.45),o.b(l,.025,-.115,.026,.007,.005,Nb,wt);else{let h=.092*c;o.s(l,.031,-.052-h*.62,.034,.042,h,nh,wt,-.12),o.s(l,.002,-.061-h,.032,.059,.037,yo,wt,.48),o.s(l,.043,-.059-h*.79,.029,.017,.024,ih,wt)}}return o.s(-.057*e,-.017,-.038,.052,.069,.094,nh,wt,.34,.19*e),o.s((s?-.04:-.079)*e,-.039,-.067,.044,.046,.073,yo,wt,.22,(s?-.81:.34)*e),o.c(0,0,.027,.126,.057,.126,ih,wt,Math.PI/2),o.c(0,0,.01,.13,.012,.13,5792102,wt,Math.PI/2),o.b(0,.062,.029,.079,.012,.035,2436144,wt),o.b(.013*e,.071,.029,.029,.006,.014,15302976,et),o.mesh(t)};this.bent=n(!0),this.open=n(!1),this.root.add(this.bent,this.open);let r=new Wt;r.c(0,.5,0,.158,1,.158,vp,wt);for(let s of[.07,.14,.39,.55,.77])r.s(0,s,0,.176,.094,.173,vp,wt,.12*e);r.c(0,.899,0,.151,.155,.151,ih,wt),r.c(0,.856,0,.154,.03,.154,8409913,wt),r.c(0,.99,0,.128,.05,.128,yo,wt),this.sleeve=r.mesh(t),this.hide()}hide(){this.root.visible=this.sleeve.visible=!1}pose(t,e,n,r,s,o,a){this.root.visible=this.sleeve.visible=!0,this.bent.visible=r,this.open.visible=!r,this.root.position.set(t,e,n),this.root.rotation.set(s,o,a,"YXZ"),this.anchor.set(this.side*(r?.237:.281),r?-.331:-.381,-.066),this.axis.subVectors(this.root.position,this.anchor),this.sleeve.position.copy(this.anchor),this.sleeve.scale.y=this.axis.length(),this.sleeve.quaternion.setFromUnitVectors(Fb,this.axis.normalize())}},rh=class{constructor(t,e){$(this,"arms");this.arms=[new sh(e,-1),new sh(e,1)];for(let n of this.arms)t.add(n.root,n.sleeve)}pose(t,e){for(let r of this.arms)r.hide();let n=Math.min(1,e*1.34);if(t.climb){let r=t.climb.progress;if(t.climb.ride){let s=Vi(r/.14)*(1-Vi((r-.8)/.2));for(let o of this.arms){let a=(t.climb.ride.up?1:-1)*r*6*Math.PI+o.side*Math.PI/2;o.pose(o.side*.215*n,-.44+(.425+.152*Math.sin(a))*s,-.37-(.14+.07*Math.cos(a))*s,!1,1.18-.25*Math.cos(a),o.side*.23,o.side*.07)}return s}for(let[s,o]of this.arms.entries()){let a=We((r-.077*s)/.923,0,1),l=Vi(a/.33),c=Vi((a-.35)/.65);o.pose(o.side*(.25-.066*l+.06*c)*n,-.412+.29*l-.286*c,-.298-.285*l+.35*c,!1,.24-.52*c,o.side*.16,o.side*.15)}return Vi(r/.21)*(1-Vi((r-.72)/.28))}if(t.swing>0){let r=Zo-t.swing,s=Vi((r-.016)/(Jo-.016)),o=Vi((r-Jo-.017)/.284),a=s-o,l=Math.sin(Math.PI*a);return this.arms[0].pose((-.295+.268*a-.037*l)*n,-.366+.314*a+.11*l,-.223-.398*a+.025*l,!0,.14+.18*a,-.33+.09*a,-.52+.45*a),Vi(r/.105)*(1-Vi((r-.241)/.253))}return 0}};var _o=Math.PI,vf=11183243,oh=7413526,Mf=2169114,ah=1250331;function zb(){let i=En(64,64),t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#000000e8"),t.addColorStop(.5,"#0000007f"),t.addColorStop(1,"#00000000"),i.fillStyle=t,i.fillRect(0,0,64,64);let e=new tn(new jn(1.58,1.31),new ur({map:new dn(i.canvas),transparent:!0,depthWrite:!1}));return e.rotation.x=-_o/2,e}function Ob(i){let t=[[.76,.259,.159],[.86,.23,.151],[1,.197,.147],[1.23,.256,.157],[1.35,.262,.14],[1.43,.11,.104],[1.435,.012,.015]],e=new ze,n=[],r=[],s=bn(i*742);for(let o=0;o<t.length;o++){let[a,l,c]=t[o];for(let h=0;h<20;h++){let f=h*_o/10,u=o*20+h,p=o*20+(h+1)%20;n.push(Math.sin(f)*(l+s()*.022),a-s()*(o===0?.186:.033),Math.cos(f)*(c+s()*.021)+(a-1)*.12),o>0&&r.push(u-20,p-20,p,p,u,u-20)}}return e.setAttribute("position",new te(n,3)),e.setIndex(r),e.computeVertexNormals(),e}function Bb(i,t){let e=new Re,n=new Re,r=new Re;e.add(n),n.add(r),r.position.set(0,1.475,.11);let s=[11575171,10592387,10061952][t],o=[6182216,6308416,3888475][t],a=[3750979,4472635,3749175][t],l=new Wt,c=f=>{f.add(l.mesh(i)),l=new Wt},h=bn(t*465+952);l.shape(Ob(t),0,0,0,1,1,1,o,wt),l.c(0,1.45,.119,.137,.21,.16,s,Ae,.43),l.r(0,1.259,.203,.207,.334,.068,3550761,wt,.17);for(let f of[-1,1]){l.r(.111*f,1.294,.198,.09,.287,.083,8746858,wt,.18,0,-f*.44),l.b(.157*f,1.173,.137,.121,.13,.047,o,wt,.17,.58*f,.14*f),l.b(.157*f,1.221,.153,.135,.04,.042,7563099,wt,.17,.58*f,.14*f);for(let u=0;u<5;u++)l.r(f*(.09+h()*.12),.833+h()*.36,.12,.072,h()*.16,.052,5058857,wt,.16,.6*f,h());l.s(.19*f,1.35,.084,.204,.124,.216,o,wt)}for(let f=0;f<19;f++)l.r((h()-.5)*.2,1.33-h()*.26,.224,.01+h()*.024,.03+h()*.104,.019,h()>.35?5250074:oh,wt,.21,.14,h()-.5);l.b(0,1,.167,.031,.379,.013,3550500,wt,.11);for(let f=0;f<5;f++)l.s(.023,.89+f*.069,.168+f*.009,.019,.021,.02,vf);if(t===2)for(let f of[-1,1])l.b(.141*f,1.26,.194,.052,.261,.02,13865273,wt,.18,.38*f,-.06*f);c(n),l.s(0,.15,.029,.241,.288,.258,s,Ae,.12),l.r(0,.069,.069,.202,.141,.195,8416857,Ae),l.r(0,.011,.112,.143,.093,.135,5974821,Ae,.45),l.s(0,.051,.152,.153,.105,.058,Mf,wt),l.r(0,-.004,.138,.149,.065,.091,s,Ae,.07);for(let f=-3;f<=3;f++)l.b(f*.017,.083+.001*f*f,.179-.001*f*f,.015,.011+h()*.016,.012,vf,Ae,.14,0,h()*.26),f!==1&&l.b(f*.014,.023,.179-.001*f*f,.012,.008+h()*.015,.011,vf,Ae,.24,0,-h()*.31);l.r(0,.133,.16,.047,.09,.063,s,Ae,-.29),l.r(0,.104,.183,.042,.025,.022,Mf,Ae);for(let f of[-1,1]){l.r(.114*f,.13,.022,.044,.084,.047,s,Ae),l.r(.073*f,.112,.121,.073,.06,.079,s,Ae,-.11,0,f*.36),l.s(.052*f,.158,.143,.092,.07,.046,2958369,wt,0,.23*f,.1*f),l.s(.05*f,.159,.166,.041,.028,.019,16742676,et,0,.17*f,.18*f),l.s(.05*f,.159,.176,.016,.016,.008,16777133,et),l.r(.055*f,.19,.137,.118,.049,.067,s,Ae,.27,.31*f,.3*f),l.r(.085*f,.058,.111,.042,.106,.051,7419690,Ae,.4,0,-.21*f);for(let u=0;u<5;u++)l.r(f*(.035+h()*.043),h()*.065,.163,.012,.047,.022,oh,Ae,.16,0,.13)}if(l.r(-.053,.238,.123,.051,.06,.028,6760224,Ae,.6),t!==1){l.s(0,.219,-.024,.253,.182,.235,3223080,wt,-.14);for(let f=0;f<23;f++)l.r(h()*.158-.079,.284+h()*.023,.032+h()*.03,.035,h()*.078+.018,.067,Mf,wt,-h(),h(),h())}else l.r(.044,.243,.09,.13,.086,.091,oh,Ae);c(r);for(let f of[-1,1]){let u=new Re,p=new Re;n.add(u),u.position.set(.245*f,1.305,.041),u.add(p),p.position.set(.029*f,-.321,0),l.s(.006*f,-.093,0,.18,.356,.199,o,wt),l.c(.021*f,-.209,0,.154,.199,.15,o,wt,0,0,f*.064);for(let g=0;g<7;g++)l.r(.02*f+.05*Math.sin(g),-.31+h()*.036,.047*Math.cos(g),.07,h()*.117,.071,o,wt,.13);l.r(.026*f,-.31,0,.125,.102,.112,s,Ae),c(u),l.s(0,-.112,0,.115,.28,.116,s,Ae),l.c(0,-.24,0,.077,.147,.086,s,Ae),l.r(f*.019,-.143,.029,.063,.135,.042,oh,Ae,.19),l.s(0,-.334,0,.104,.143,.069,s,Ae);for(let g=0;g<4;g++){let d=(g-1.5)*.025;l.c(d*1.2,-.41,.01,.021,.084,.023,s,Ae,-.2,0,d*4),l.c(d*1.37,-.454+h()*.024,.038,.02,.054,.022,8672072,Ae,-.89)}l.s(-f*.055,-.347,.028,.037,.099,.044,s,Ae,-.52,0,-.54*f),c(p);let m=new Re,x=new Re;e.add(m),m.position.set(f*.126,.852,0),m.add(x),x.position.set(0,-.42,0),l.s(0,-.159,0,.22,.556,.249,a,wt),l.c(0,-.335,0,.176,.195,.19,a,wt),l.r(0,-.383,.052,.16,.137,.111,t===1?6570292:a,wt),c(m),l.c(0,-.175,0,.15,.374,.159,a,wt),l.s(0,-.118,-.021,.17,.308,.188,a,wt),l.b(0,-.36,.046,.177,.126,.295,2433314,wt),l.s(0,-.357,.147,.175,.117,.19,2433314,wt),l.b(0,-.415,.063,.18,.034,.34,ah,wt),c(x)}return e}var ch=class{constructor(t,e){$(this,"world");$(this,"models");$(this,"shade",zb());$(this,"active",new Map);this.world=t,this.models=[0,1,2].map(n=>Bb(e,n))}update(t,e){for(let[n,r]of this.active)t.some(s=>s.id===n)||(this.world.remove(r),this.active.delete(n));for(let n of t){let r=this.active.get(n.id);r||(r=new Re,r.add(this.models[(n.id-1)%3].clone(),this.shade.clone()),this.active.set(n.id,r),this.world.add(r));let[s,o]=r.children,[a,l,c]=s.children,[h,,f,u]=a.children,p=Math.min(1,n.dead*2.1),m=n.walk,x=n.pain/.15,g=Math.sin(n.wind/.34*_o),d=Ke(n.x,n.y)+.004+n.y,b=n.climb?Math.sin(n.climb.progress*Math.PI):0,y=n.stagger/.35;o.visible=!n.climb&&n.grounded,r.position.set(n.x,d,n.z),r.rotation.y=n.yaw,o.position.y=.024,o.scale.y=1+p,s.scale.set(n.scale,oc(n),n.scale),s.position.y=(.025*Math.sin(2*m)+.012*Math.sin(4*e+n.id))*(1-p)+p*.204-Math.max(0,n.dead-1.8)*.64,s.rotation.x=-p*1.61+b*.29-y*.165,a.rotation.set(.105+g*.27-x*.32+.041*Math.sin(m),.15*Math.cos(m),.064*Math.cos(m)+.026),h.rotation.set(-.123+x*.27+.067*Math.sin(e*3+n.id),.16*Math.sin(m+.5),.19*Math.sin(e*1.37+n.id)-.126+y*.28);for(let[M,v]of[l,c].entries()){let T=m+M*_o,_=M===0?f:u;v.rotation.x=-Math.sin(T)*.535-.055-b*(M?.33:1.07),v.children[0].rotation.x=Math.max(0,Math.cos(T))*.71+.08,_.rotation.set(-.58-.51*M+.35*Math.sin(T)-g*.6+x*.23-b*(1.5-.28*M),.13*(1-M*2),(.23+.22*Math.sin(T))*(M*2-1)),_.children[0].rotation.x=-.45+.23*Math.sin(T+1)}}}},lh=class{constructor(t){$(this,"camera",new Qe(58,1,.01,4));$(this,"stage",new fr);$(this,"rig",new Re);$(this,"hands");$(this,"cell");$(this,"flash");$(this,"mat");this.mat=new ve({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,uniforms:{...t.uniforms,hand:{value:1}}}),this.stage.add(this.rig),this.hands=new rh(this.stage,this.mat);let e=new Wt,n=1777962,r=4278868,s=9016732,o=13075789,a=16752424,l=6813695,c=(h,f,u,p,m=0,x=0,g=0)=>e.c(x,g,h,f,u,f,p,m,_o/2);c(-.16,.129,.67,n),c(-.34,.109,.31,l,et);for(let h=0;h<10;h++)c(-.45+h*.022,.134,.013,h%3===0?o:r);for(let h of[-1,1]){e.b(.062*h,.016,-.405,.018,.04,.341,s),e.b(.078*h,-.005,-.456,.013,.018,.205,l,et),e.b(.07*h,.029,-.501,.014,.032,.068,o),e.b(.069*h,-.021,-.029,.024,.128,.285,r),e.b(.082*h,-.004,-.035,.006,.027,.257,o),e.b(.054*h,.071,.009,.018,.021,.264,s);for(let f=0;f<8;f++)e.b(.081*h,.035,.088-f*.026,.015,.033,.014,n,0,.28)}c(-.52,.152,.046,n),c(-.541,.144,.011,s),e.b(0,-.04,.012,.141,.118,.32,n),e.b(0,.046,-.008,.139,.062,.334,r),e.b(0,.078,.031,.077,.016,.262,ah);for(let h=0;h<11;h++)e.b(0,.086,.154-h*.024,.084,.013,.013,r);e.b(0,.095,-.022,.093,.019,.093,s),e.ring(0,.146,-.036,.121,.12,.155,n),e.ring(0,.146,-.012,.113,.11,.113,s),e.ring(0,.146,-.004,.091,.091,.039,r),e.b(.058,.145,-.029,.027,.032,.035,o),e.b(0,.146,-.044,.004,.004,.004,16731164,et);for(let h=0;h<5;h++)e.b(-.054,.086,.023+h*.021,.011,.005,.012,l,et);e.b(0,.018,.167,.137,.122,.031,n),e.b(0,.02,.187,.109,.084,.019,r),e.b(0,.021,.198,.087,.051,.009,ah);for(let h=0;h<4;h++)e.b(-.031+h*.02,.022,.204,.013,.022,.004,h===3?a:l,et);for(let h of[-.048,.048])for(let f of[-.012,.052])c(.196,.009,.006,s,0,h,f);e.b(0,-.096,.239,.124,.18,.196,n,0,-.22);for(let h of[-1,1]){let f=.061*h,u=h<0?-.197:.112;e.s(f,-.116,u,.154,.166,.207,2631466,wt,-.32);for(let p=0;p<4;p++)e.s(f*1.26,-.064,u-.075+p*.041,.054,.117,.044,3355191,wt,.16,0,-.26),e.b(f*1.58,-.056,u-.068+p*.041,.021,.047,.03,2434342,wt,.09,0,.21);e.s(f*1.31,-.048,u+.041,.069,.111,.063,2369067,wt,-.84),e.line([f,-.144,u+.032],[f*3.5,-.37,u+.316],.19,3291968,wt),e.line([f*1.39,-.176,u+.073],[f*1.68,-.205,u+.107],.182,1514015,wt)}this.rig.add(e.mesh(this.mat)),e=new Wt,c(.009,.075,.251,n,0,-.102,.024);for(let h=0;h<7;h++)c(-.086+h*.029,.078,.016,o,0,-.102,.024);c(.128,.079,.035,r,0,-.102,.024),c(.149,.053,.011,l,et,-.102,.024),c(.157,.036,.014,ah,0,-.102,.024),this.cell=e.mesh(this.mat),this.rig.add(this.cell),e=new Wt;for(let h=0;h<7;h++)e.r(0,0,-.62,.053,.073,.28,h%2===0?12845055:3592191,et,Math.sin(h*2)*.41,Math.cos(h*2)*.41);this.flash=e.mesh(this.mat),this.rig.add(this.flash)}draw(t,e,n){let r=e.p,s=r.aim,o=r.moving*(1-.84*s),a=Math.sin(r.reload/jo*_o);this.camera.aspect=n,this.camera.fov=n<1?72:58,this.camera.updateProjectionMatrix();let l=this.hands.pose(r,n),c=Math.min(.194,n*.217);this.rig.position.set(l*.109+c*(1-s)+Math.sin(r.bob)*o*.014-a*.07,-l*.49-.146-(1-s)*(n<1?.171:.084)+.007*o*Math.cos(2*r.bob)+Math.sin(e.time*2.3)*.002+a*.024+r.kick*.015,-.51+r.kick*.052-.018*a),this.rig.rotation.set(-l*.26+(1-s)*.066+r.kick*.09+a*.53,(1-s)*.154+a*.54,(1-s)*(-.054+o*.045*Math.sin(r.bob))-a*.54,"YXZ"),this.cell.position.set(-.062*a,0,.21*a),this.flash.visible=r.flash>.022,this.flash.rotation.z=e.time*90,t.clearDepth(),t.render(this.stage,this.camera)}};var He=Math.PI,jt=13210699,hh=16767650,li=2235168,Hi=5383462,Bs=9969717,uh=5642026,Ia=1260608,Mp=15191456,Vb=9728354,La=16732715,ks=16769956;function Hb(i){let t=En(2048,1536),e={},n="#ffe2a3",r="#241b21",s="#13343a",o="#74142a";function a(f,u,p,m,x,g,d){t.save(),t.translate(u,p),t.fillStyle=g,t.fillRect(0,0,m,x),t.beginPath(),t.rect(0,0,m,x),t.clip(),d(),t.restore(),e[f]=[(u+2)/2048,1-(p+x-2)/1536,(m-4)/2048,(x-4)/1536]}function l(f,u,p,m,x,g=n,d="sans-serif"){t.fillStyle=g,t.textAlign="center",t.textBaseline="middle",t.font="900 "+m+"px "+d,t.fillText(f,u,p,x)}function c(f,u,p,m,x=20){t.strokeStyle=m,t.lineWidth=4;for(let g=0;g<=x;g++){let d=g*He/x;t.beginPath(),t.moveTo(f,u),t.lineTo(f+p*Math.cos(d),u-p*Math.sin(d)),t.stroke()}}a("name",0,0,1536,256,o,()=>{c(768,260,805,"#9f2935",44);for(let f of[-1,1])for(let u=0;u<4;u++)t.fillStyle="#fc9c48",t.fillRect(768+f*(536+23*u),54+u*19,f*(201-u*23),7);for(let[f,u]of Array.from("RIALTO").entries())l(u,343+f*170,148,237,168,r),l(u,343+f*170,138,237,168,"#fff0ba")}),a("bill",0,256,1536,256,"#ffdd96",()=>{t.fillStyle="#cea86a";for(let f=0;f<6;f++)t.fillRect(0,8+f*48,1536,2);l("\u2605    M I D N I G H T   S H O W    \u2605",768,62,67,1390,o),l("T H E   B L A C K O U T",768,172,115,1440,r)}),["C O N C E S S I O N S","A U D I T O R I U M","\u2191    AUDITORIUM    \u2022    3","\u2190   CONCESSIONS   \u2192","R I A L T O","L O C K E D","P O P C O R N","M I L L H A V E N   \u2022   1 9 2 8"].forEach((f,u)=>{a("tag"+u,u%2*768,512+128*Math.floor(u/2),768,128,u===5||u===6?o:s,()=>{t.strokeStyle="#c58c4b",t.lineWidth=4,t.strokeRect(9,8,750,111),l(f,384,68,84,696)})});for(let f=0;f<2;f++)a("poster"+f,1536,f*768,512,768,f?"#182b3e":"#4c0d24",()=>{let u=f?"#69c9bf":"#ff8541";c(256,500,560,f?"#245164":"#781930",25),t.fillStyle=u,t.beginPath(),t.arc(256,276,162,0,2*He),t.fill(),t.fillStyle="#10151e";for(let p=0;p<16;p++){let m=500-(p*103+47)%182;t.fillRect(p*33,m,35,540-m);for(let x=0;x<4;x++)t.fillStyle=u,t.fillRect(8+p*33,m+9+x*23,6,10),t.fillStyle="#10151e"}if(t.fillRect(0,524,512,256),f)t.beginPath(),t.arc(219,253,127,0,He*2),t.fill(),t.fillRect(256,171,7,243);else{t.fillStyle=n,t.beginPath();for(let[p,m]of[[290,109],[143,326],[231,312],[181,461],[355,244],[265,260]])t.lineTo(p,m);t.fill()}l("R I A L T O    P I C T U R E S",256,50,26,434),l(f?"LAST TRAIN":"BLACKOUT",256,600,87,462,n,"serif"),l(f?"T O    M I L L H A V E N":"A   C I T Y   I N   D A R K N E S S",256,670,27,420,u),t.strokeStyle=n,t.lineWidth=5,t.strokeRect(15,15,482,738)});a("menu",0,1024,1024,512,r,()=>{for(let[f,u]of["BUTTERED POPCORN","SODA  /  LARGE","CHOCOLATE MALTS","CANDY BOX"].entries())l(u,364,89+f*111,63,674),l(["25\xA2","15\xA2","35\xA2","10\xA2"][f],864,89+f*111,79,200,"#ffac55")}),a("crest",1024,1024,512,512,o,()=>{c(256,421,370,"#ca7943",26),t.fillStyle=r,t.beginPath(),t.arc(256,261,172,0,He*2),t.fill(),l("R",249,276,301,316,n,"serif"),t.strokeStyle=n,t.lineWidth=6,t.strokeRect(9,9,494,494)});let h=new dn(t.canvas);return h.anisotropy=4,{uv:e,mat:new ve({vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,uniforms:{...i.uniforms,atlas:{value:h}}})}}function Sp(i,t,e){let{mat:n,uv:r}=Hb(t),s=new Wt,o=new Wt;function a(u,p,m,x,g,d,b=0){s.frame(u,p,m,b,()=>{s.b(0,0,-.041,x+.086,g+.086,.076,jt),s.b(0,0,.002,x+.028,g+.028,.031,li)}),o.label(u+Math.sin(b)*.022,p,m+Math.cos(b)*.022,x,g,r[d],b)}s.frame(-10.35,0,-12,He/2,()=>{s.b(0,10.54,0,14,13.96,.4,6505531,Q),s.b(0,9.49,.23,11.94,10.58,.18,Ia);for(let u of[-1,1]){s.b(u*4.45,1.7,.21,5.09,3.39,.36,Ia);for(let p of[2.25,4.53,6.62]){s.b(u*p,1.58,.53,.38,3.14,.54,li);for(let m of[-1,1])s.b(u*p+.123*m,1.67,.815,.037,2.61,.044,jt);for(let m of[.32,2.83])s.b(u*p,m,.57,.49,.16,.61,jt)}for(let p of[3.38,5.57])s.b(u*p,1.69,.48,1.78,2.62,.16,li);for(let p=0;p<4;p++){let m=u*(6.51-p*.55),x=10.09-p*.74;s.b(m,4.2+x/2,.36,.49,x,.46,p%2?8409403:12157521,Q),s.b(m,4.4+x/2,.605,.056,x-.54,.036,p%2?La:jt,p%2?et:0)}for(let p=0;p<6;p++){let m=8.39+p*.4;s.line([0,5.1,.37],[u*4.55,m,.37],.055,jt,0,!0)}}for(let u=0;u<5;u++){let p=13.97-u*1.95;s.b(0,14.18+u*.72,.25,p,.73,.61,9789502,Q),s.b(0,14.5+u*.72,.57,p,.085,.105,jt)}s.b(0,11.16,1.02,.68,7.5,1.68,uh);for(let u of[-1,1])for(let p of[.32,1.78])s.b(u*.364,11.16,p,.072,7.46,.053,La,et);for(let u of[7.46,14.88])s.b(0,u,1.05,.92,.15,1.83,jt);s.b(0,11.18,1.88,.1,7.41,.1,La,et),s.b(0,3.58,1.53,13.61,1.05,2.61,uh),s.b(0,4.155,1.42,14,.11,2.84,6444372,Q);for(let u of[3.01,3.13,4.045,4.145])s.b(0,u,1.52,13.82,.056,2.77,jt),s.b(0,u,2.92,13.84,.043,.046,La,et);for(let u of[-1,1]){for(let p=0;p<4;p++)s.b(u*(4.96+.22*p),3.57,2.9,.11,.48-p*.06,.08,ks,et);for(let p=0;p<10;p++)s.b(u*(6.65-p*.145),3.56,2.92,.062,.81,.09,jt)}for(let u=0;u<52;u++){let p=(u-25.5)*.26;for(let m of[3.195,3.978])s.s(p,m,2.947,.075,.075,.064,ks,et);if(u%2===0)for(let m of[.94,1.65,2.36])s.b(p,3.033,m,.126,.043,.13,ks,et)}}),a(-9.62,6.05,-12,8.62,1.53,"name",He/2),a(-7.432,3.585,-12,9.19,.677,"bill",He/2);for(let u of[-1,1]){for(let p=0;p<6;p++){let m=r.name;o.label(-9.3,14.14-1.18*p,-12+u*.348,1.07,1.065,[m[0]+(p*170+258)/2048,m[1],170/2048,m[3]],u<0?He:0)}for(let[p,m]of[3.38,5.57].entries())a(-9.74,1.62,-12+u*m,1.35,2.11,"poster"+(u<0?1-p:p),He/2);e(-7.37,3.5,-12+u*4.4,3.55,16737321,.39),e(-9.38,5.94,-12+u*3.33,3.11,16729380,.42)}s.b(-14.24,5.69,-18.99,8.48,11.12,.17,Hi),s.b(-14.24,7.5,-5.08,8.48,7.97,.2,Hi),s.b(-14.24,11.19,-12,8.48,.16,14,Vb,Q);for(let u of[-18.35,-10.44])s.b(u,5.64,-16.45,.22,11.16,5.1,Hi),s.b(u,7.51,-9.54,.22,7.52,8.78,Hi);for(let u of Lh)s.b(u.x,.15+(u.bottom+u.h)/2,u.z,u.w,u.h-u.bottom,u.d,li,Q),s.b(u.x,.156+u.h,u.z,u.w,.012,u.d,uh,wt);s.b(-14.25,3.9,-13.88,7.76,.55,.13,Hi);for(let u of[-1,1])s.b(-14.25+u*2.855,2.12,-13.95,2.47,4.16,.13,Hi),a(-14.25+u*2.88,1.79,-13.85,1.04,1.61,"poster"+(u>0?1:0));for(let u of Ao){let p=.15+u.h;s.b(u.x,p-(u.h-u.bottom)/2,u.z,u.w,u.h-u.bottom,u.d+.002,Hi),s.b(u.x,p-.075,u.z,u.w-.26,.174,u.d+.01,Bs,wt),s.b(u.x,p+.018,u.z+(u.x===-14.25?1:-1)*u.d*.43,u.w-.19,.022,.038,jt);for(let m of[-1,1])s.b(u.x+m*(u.w*.5-.25),p+.017,u.z,.045,.012,u.d,hh)}function l(u,p,m,x,g,d,b){for(let y=0;y<=b;y++){let M=y/b,v=u+(x-u)*M,T=p+(g-p)*M,_=.15+m+(d-m)*M,E=y===0||y===b;s.c(v,_+.48,T,E?.116:.043,1,.043+(E?.073:0),jt),E?(s.c(v,_+.15,T,.218,.3,.218,li),s.s(v,_+1.09,T,.185,.185,.185,hh)):s.c(v,_+.48,T,.089,.138,.089,jt)}for(let y of[.18,.96])s.line([u,.15+m+y,p],[x,.15+d+y,g],y>.5?.088:.048,jt)}for(let[u,p]of Ya.entries()){let m=u===1?p.x2-.075:p.x1+.075;l(m,p.start,p.low,m,p.end,p.high,p.n),(u===0||u===3)&&l(p.x2-.075,p.start,p.low,p.x2-.075,p.end,p.high,p.n)}l(-15.85,-13.83,4.06,-12.65,-13.83,4.06,13),l(-16,-11.75,7.5,-16,-6.95,7.5,18);for(let u of[-15.85,-12.65]){for(let p of Ao.filter(m=>m.bottom===2.03&&Math.abs(m.x-u)<1.3))s.b(u,.15+p.h/2,p.z,.124,p.h,p.d,Hi);s.line([u,4.21,-13.9],[u,2.18,-17.05],.14,jt)}for(let u=-10;u<=10;u++){let p=.149*u;s.line([-14.25,4.09,-18.82],[-14.25+Math.sin(p)*3.58,4.09+Math.cos(p)*3.58,-18.82],u%2?.046:.088,jt,0,!0)}a(-14.25,4.91,-18.66,1.48,1.48,"crest"),a(-14.25,3.56,-18.66,3.39,.52,"tag3");for(let u of[-1,1]){let p=-14.25+3.02*u;for(let m of[-1,0,1])s.b(p+m*.164,4.67,-18.64,.126,m?2.16:2.85,.16,m?jt:ks,m?0:et),s.b(p+m*.164,4.67,-18.55,.051,m?1.47:2.09,.028,ks,et);e(p,4.69,-18.38,2.85,16756295,.53)}function c(u,p,m,x,g){s.c(u,(x+p)/2,m,.055,x-p,.055,jt);for(let d=0;d<3;d++){let b=g*(1-d*.22),y=p-d*.12;s.c(u,y,m,b,.115,b,ks,et),s.c(u,y+.062,m,b+.065,.043,b+.065,jt)}e(u,p-.18,m,g*2.47,16757073,.36)}c(-14.25,7.93,-15.55,11.1,1.44),c(-14,7.08,-8.02,7.41,.84),c(-13.35,10.52,-8.89,11.1,1.16);for(let[u,p]of[[-18.23,1],[-10.56,-1]]){for(let m=-18.52;m<-5.4;m+=1.61){s.b(u,7.48,m,.089,7.09,.094,jt);for(let x of[6.18,9.33])s.b(u+p*.049,x,m,.11,.84,.18,li),s.b(u+p*.119,x,m,.083,.58,.123,ks,et)}for(let m of[4.38,5.12,7.35,7.82,8.66,10.96])s.b(u,m,-12,.1,.074,13.67,jt)}let h=4.06+.15;s.frame(-11.38,h,-8.015,-He/2,()=>{s.b(0,.56,.59,5.58,1.12,.82,Ia);for(let u=-14;u<=14;u++)s.b(u*.186,.51,1.01,.037,.84,.036,jt);for(let u of[.11,.98,1.095])s.b(0,u,.62,5.58,.05,.89,jt);s.b(0,1.17,.56,5.6,.13,1.14,Mp,Q),s.b(0,1.975,-.65,5.68,2.46,.22,Ia);for(let u of[1.27,1.76,2.25])s.b(0,u,-.42,5.6,.055,.39,jt);for(let u of[-1,1])for(let p=0;p<8;p++){let m=u*(1.14+p*.188);for(let x of[1.3,1.79])s.c(m,x+.129,-.42,.112,.254,.112,p%2?9844511:1860949),s.c(m,x+.171,-.42,.115,.071,.115,hh),s.c(m,x+.292,-.42,.058,.092,.058,jt)}s.b(0,2.93,.34,5.6,.45,1.54,Bs);for(let u=0;u<28;u++)s.b(-2.7+u*.2,2.7,1.07,.078,.045,.076,ks,et);s.b(-1.93,1.36,.58,1.02,.25,.74,Bs),s.b(-1.93,2.36,.58,1.02,.24,.74,Bs);for(let u of[-1,1])for(let p of[-1,1])s.b(-1.93+u*.47,1.85,.58+p*.32,.052,.87,.053,jt);s.c(-1.93,2.12,.58,.48,.233,.46,li),s.b(-1.93,1.549,.58,.91,.132,.613,15840854);for(let u=0;u<36;u++)s.s(-2.31+u%8*.107,1.623+.054*Math.sin(u*1.6),.34+u%5*.12,.136,.153,.13,u%3?16762702:16772019);for(let u=0;u<3;u++){s.b(.1,1.26+u*.146,.82-u*.131,1.76,.072,.295,li);for(let p=0;p<7;p++){let m=-.62+p*.238;s.b(m,1.321+u*.146,.82-u*.131,.202,.069,.206,[12396063,2069895,16160556][(u+p)%3]),s.b(m,1.36+u*.146,.82-u*.131,.065,.012,.18,hh)}}s.b(1.88,1.71,.32,1.18,.96,.42,li),s.b(1.88,2.03,.54,1.136,.257,.062,Bs);for(let u=0;u<4;u++)s.b(1.5+u*.25,1.85,.625,.181,.157,.18,u%2?Ia:11354149),s.c(1.5+u*.25,1.74,.636,.057,.114,.061,li),s.c(1.5+u*.25,1.42,.765,.158,.346,.158,Mp),s.c(1.5+u*.25,1.42,.765,.16,.165,.16,Bs)}),a(-12.52,h+2.944,-8.015,4.04,.42,"tag0",-He/2),a(-10.906,h+1.83,-8.015,2.11,1.05,"menu",-He/2),a(-12.35,h+2.36,-9.945,.938,.176,"tag6",-He/2),a(-14.17,h+1.85,-5.24,2.67,.88,"tag4",He),a(-17.07,8.85,-5.24,1.99,.43,"tag2",He);for(let u of[-1,1])s.b(-14.25+u*1.395,4.594,-13.97,.106,.89,.091,jt);a(-14.25,4.584,-13.98,2.72,.41,"tag3",He),a(-14.25,4.584,-13.7,2.72,.41,"tag4"),a(-17.07,7.97,-11.797,1.94,.41,"tag2"),s.b(-17.07,7.98,-11.88,2.14,.61,.12,Hi);for(let u of[-17.78,-16.42])s.c(u,9.68,-11.88,.045,2.86,.045,jt);a(-13.31,9.22,-12.017,2.22,.46,"tag4",He);for(let u of[-2,-1,0,1,2])s.b(-13.31+u*1.06,9.37,-11.99,.051,3.42,.035,jt);s.b(-13.31,7.73,-11.99,5.48,.113,.046,jt);let f=7.5+.15;s.b(-13.31,f+1.76,-11.86,5.53,3.53,.215,uh),s.b(-13.31,f+.016,-9.11,4.99,.026,4.33,Bs,wt);for(let u of[-1,1]){s.b(-13.31+u*2.38,f+.034,-9.11,.034,.021,4.2,jt),s.b(-13.31,f+.034,-9.11+u*2.06,4.76,.021,.04,jt);let p=-13.31+u*1.19;s.b(p,f+1.27,-11.719,2.18,2.54,.11,jt);for(let m of[-1,1]){let x=p+m*.521;s.b(x,f+1.258,-11.65,1.022,2.453,.11,Hi),s.b(x,f+1.285,-11.59,.847,2.194,.019,Bs,wt),s.b(x,f+.222,-11.57,.951,.278,.049,jt),s.c(x,f+1.863,-11.559,.535,.055,.535,jt,0,He/2),s.c(x,f+1.863,-11.518,.444,.034,.444,li,sn,He/2),s.b(x-m*.32,f+1.039,-11.478,.047,.644,.086,jt);for(let g of[.76,1.32])s.b(x-m*.32,f+g,-11.532,.062,.071,.139,jt)}a(p,f+1.42,-11.442,.726,.183,"tag5"),s.b(p,f+1.04,-11.41,.665,.095,.083,li),s.b(p,f+.987,-11.352,.17,.208,.088,jt),s.b(p,f+2.612,-11.624,.307,.04,.064,La,et)}a(-13.31,f+2.96,-11.555,3.49,.499,"tag1"),a(-13.68,9.36,-5.25,3.11,.52,"tag7",He);for(let u of[-1,1])a(-10.67,9.36,-8.46+1.48*u,1.24,1.87,"poster"+(u>0?1:0),-He/2);i.add(s.mesh(t),o.mesh(n))}var vo=Math.PI,hi=4739418,rn=1317667,Gb=14000963,Vs=16757818,Tp=16379592,wp=1722706,Wb=8912877,Ep=12074532,Tf=.15;function Ap(i,t){for(let s of Ho){let o=new Wt,a=s.side;for(let l of Qs.filter(c=>c.tower===s)){let{high:c,low:h,hole:f,plane:u,dir:p}=l,m=c.h+Tf,x=h.h+Tf;for(let _ of Ur.get(c)){let{x:E,z:S,w,d:R}=_;o.b(E,m-.092,S,w,.127,R,2304304);let L=Math.ceil(R/.145);for(let D=0;D<L;D++)o.b(E,m-.016,S+(D+.5-L/2)*R/L,w,.032,.039,hi)}let{x:g,z:d,w:b,d:y}=c,M=a*(un+.035);o.b(M,m-.077,d,.1,.17,y,rn),o.b(M,m+.988,d,.076,.071,y,hi),o.b(M,m+.394,d,.047,.044,y,3554370);for(let _=-12;_<=12;_++){let E=_%6===0;o.b(M,m+.48,d+_*.239,E?.065:.033,.984,E?.062:.033,E?hi:3554370),E&&o.b(M,m+.084,d+_*.239,.094,.16,.084,rn)}for(let _ of[-1,1]){let E=d+_*(y/2-.042);o.b(g,m-.089,E,b,.19,.093,rn),o.b(g,m+.987,E,b,.066,.071,hi),o.b(g,m+.396,E,b,.04,.04,3554370);for(let S=1;S<11;S++)o.b(a*(un+S*.236),m+.477,E,.042,1,.047,3554370);o.line([M,m-.138,E],[a*10.31,m-.958,E],.079,3554370,0,!0),o.b(a*10.26,m-.9,E,.129,.33,.18,rn)}let v=m-x;for(let _ of[-1,1]){let E=l.x+_*.465;o.b(E,x+v*.5+.404,u,.061,v+.808,.09,hi),o.b(E,x+v*.5,u-p*.051,.049,v,.012,6844537);for(let w of[x+.13,m-.123,m+.765])o.b(E,w,u,.096,.11,.127,rn);o.b(E,m+.62,u,.071,.22,.097,9929315);let S=f.x+_*f.w*.5;o.b(S,m-.066,f.z,.054,.152,f.d,3554370),o.b(S,m+.861,f.z,.056,.059,f.d,6844537),o.b(S,m+.431,f.z,.042,.037,f.d,3554370);for(let w of[-1,1])o.b(S,m+.435,f.z+w*(f.d-.05)/2,.062,.872,.057,hi);o.line([E,m+.78,u],[S,m+.858,u],.053,hi,0,!0),o.b(S,m+.705,f.z-p*(f.d-.05)/2,.065,.122,.063,9929315)}let T=Math.round(v/.3);for(let _=1;_<=T;_++){let E=x+_*v/T;o.b(l.x,E,u,.914,.054,.073,6844537),o.b(l.x,E+.029,u,.754,.009,.07,10656905)}o.b(l.x,m-.062,f.z-p*f.d/2,f.w,.135,.055,9929315)}i.add(o.mesh(t))}}function Cp(i,t,e,n,r){let s=Ct+Tf,o=s+2.8,a=Vs,l=8869425;i.b(0,(n+s)/2,-4.08,14,s-n,8.16,r,Ve),i.b(0,(o+e)/2,-4.08,14,e-o,8.16,r,Ve);for(let c of[-1,1]){i.b(c*5.48,s+1.4,-4.08,3.04,2.8,8.16,r,Ve),i.b(c*2.62,s+1.4,-.06,2.69,2.8,.14,r,Ve),i.b(c*1.28,s+1.39,.055,.117,2.78,.29,rn),i.b(c*1.25,s+1.39,.214,.048,2.78,.037,a,et),i.b(c*2.64,s+1.4,-.142,2.66,2.8,.06,6776930,Q),i.b(c*2.64,s+1.41,-.18,1.44,1.59,.075,rn);for(let h=-4;h<=4;h++)i.b(c*2.64,s+1.5+h*.16,-.23,1.38,.11,.055,hi,0,.38)}i.b(0,s+1.4,-6.82,8,2.8,2.61,4409669,Q),i.b(0,s-.017,-2.66,7.96,.038,5.62,6309685,Q),i.b(0,s+2.77,-2.66,7.96,.09,5.65,8291199,Q),i.b(0,s+2.6,.108,2.62,.41,.207,rn),i.label(0,s+2.61,.226,2.39,.338,t.dispatch),i.b(0,s+2.48,-.128,1.2,.36,.14,rn),i.label(0,s+2.48,-.21,1.06,.279,t.exit,vo);for(let c of[-1,1]){i.b(c*3.526,s+1.18,-2.98,.818,2.36,3.92,rn);for(let f=0;f<5;f++){let u=-1.41-.775*f;i.b(c*3.48,s+1.18,u,.75,2.28,.737,f===1?3428948:5138021);for(let p of[1.88,1.98,2.08,.26,.36])i.b(c*3.087,s+p,u,.036,.036,.43,rn);i.b(c*3.07,s+1.16,u+.25,.065,.25,.061,Gb),i.b(c*3.088,s+1.646,u,.028,.1,.217,13354670)}let h=c===1?-4.1:-1.44;i.b(0,s+2.66,h,2.41,.096,.35,rn);for(let f of[-1,1])i.b(0,s+2.6,h+f*.083,2.21,.05,.046,Tp,et)}i.b(0,s+.5,-4.998,4.55,1,.99,l,Q),i.b(0,s+1,-4.98,4.69,.091,1.11,12430733,Q),i.b(0,s+1.93,-5.452,3.15,1.11,.11,rn),i.label(0,s+2.08,-5.389,2.71,.56,t.power);for(let c=-3;c<=3;c++)i.b(c*.608,s+.51,-4.486,.58,.78,.041,hi),i.b(c*.608,s+.802,-4.45,.24,.054,.092,10593184);for(let c of[-1,1]){i.b(1.45*c,s+1.31,-4.931,.91,.51,.68,rn),i.b(1.45*c,s+1.32,-4.576,.72,.29,.055,l);for(let h=-2;h<=2;h++)i.b(1.45*c+h*.11,s+1.31,-4.54,.061,h%2?.11:.19,.035,a,et)}i.b(0,s+1.059,-4.76,.721,.034,.51,rn)}function Rp(i,t){for(let e of[-1,1]){i.b(1.193*e,1.895,-1.845,.059,.89,1.74,wp),i.label(e*1.228,1.99,-1.845,1.69,.426,t.power,e*vo/2),i.b(e*1.231,1.615,-1.845,.025,.066,1.69,Vs,et),i.b(e*1.194,.99,-.52,.079,.414,4.13,wp);for(let n=0;n<3;n++){let r=-2.416+n*.592;i.b(e*1.237,1.196,r,.069,.483,.555,11974310),i.b(e*1.28,1.297,r,.024,.07,.18,rn)}i.label(e*1.225,1.062,.49,.58,.36,t.unit,e*vo/2);for(let n=0;n<4;n++)i.b(e*(.15+n*.259),1.113,-2.791,.184,.62,.04,n%2?Ep:Vs,0,0,0,e*.57);i.b(.89*e,2.428,.77,.23,.174,.324,Vs,et),i.b(.63*e,2.42,1.02,.177,.062,.063,Tp,et)}i.b(0,2.345,.883,2.04,.08,.468,rn),i.b(0,2.462,.95,1.42,.138,.16,Vs,et),i.label(0,1.522,1.275,.93,.237,t.power);for(let e of[-2.38,-1.11,.43])i.b(0,2.666,e,2.21,.067,.081,hi);for(let e of[-1,1])i.b(.834+.23*e,2.726,-.938,.072,.122,3.722,12742691);for(let e=0;e<12;e++)i.b(.834,2.726,-2.61+.3*e,.453,.048,.055,12174008);i.b(0,1.756,-2.804,1.58,1.36,.132,rn),i.label(0,2.275,-2.88,1.279,.222,t.power,vo);for(let e=-2;e<=2;e++){i.c(e*.234,1.664,-2.883,.174,.657,.173,hi);for(let n of[1.47,1.86])i.c(e*.234,n,-2.883,.176,.093,.176,Wb,et)}}function Pp(i,t,e){let n=new Wt;n.ring(0,.126,0,.303,.303,.47,Vs,et),n.b(0,-.123,0,.056,.311,.039,Vs,et);for(let o of[-.234,-.146])n.b(.047,o,0,.103,.044,.038,Vs,et);n.b(-.139,-.088,0,.161,.223,.043,Ep,0,0,0,-.28);let r=n.mesh(t);r.position.set(-14.92,5.714,zr.z),i.add(r),n=new Wt,n.b(0,0,0,1.428,.981,.061,hi);for(let o=-5;o<=5;o++)n.b(0,.083*o,-.037,1.392,.021,.034,8486770);n.b(0,0,-.078,.78,.44,.05,rn),n.label(0,.04,-.11,.684,.309,e.live,vo),n.b(0,-.179,-.112,.612,.033,.036,16737070,et);let s=n.mesh(t);return s.position.set(On.x,1.668,On.z-.172),i.add(s),o=>{r.visible=o.task==="search",r.position.y=5.725+.062*Math.sin(o.time*2.83),r.rotation.y=vo*.5+.7*Math.sin(o.time*1.83);let a=o.task==="open"?Math.max(0,Math.min(1,(o.notice-2.76)/.64)):1;s.scale.y=a,s.position.y=1.668+.49*(1-a),s.visible=a>.005}}var ls=Math.PI,pn=2106666,Xb=8489614,qb=1185563;function Mo(i,t,e,n){let r=e?1252127:1517107,s=e?5524809:Xb,o=e?Q:0,a=[0,0,1],l=[0,1,0],c=[[-2.262,.786,.916],[-2.19,.92,.981],[-1.942,.975,1.012],[-1.45,1.001,1.022],[-.61,1.018,1.021],[.76,.961,1.02],[1.235,.941,1.016],[1.97,.843,.995],[2.2,.771,.931],[2.255,.66,.843]];for(let h=1;h<c.length;h++){let[f,u,p]=c[h-1],[m,x,g]=c[h];i.panel([-.79,u,f],[.79,u,f],[.79,x,m],[-.79,x,m],l,t,o);for(let d of[-1,1]){let b=[d,.5,0];i.panel([.79*d,u,f],[d*p,u-.079,f],[d*g,x-.079,m],[.79*d,x,m],b,t,o),i.panel([d*p,u-.079,f],[d*p,.642,f],[d*g,.642,m],[d*g,x-.079,m],b,t,o),i.panel([d*p,.642,f],[d*p*.955,.305,f],[d*g*.955,.305,m],[d*g,.642,m],b,t,o),i.line([d*p,.648,f],[d*g,.648,m],.024,pn,0,!0)}}i.b(0,.44,0,1.74,.43,4.44,pn),i.b(0,.547,-2.231,1.803,.494,.081,t,o),i.b(0,.507,2.234,1.696,.34,.084,t,o),i.b(0,.333,0,1.99,.116,2.071,t,o),i.panel([-.946,.981,-1.552],[.946,.981,-1.552],[.787,1.512,-.807],[-.787,1.512,-.807],[0,1,-1],r,sn),i.panel([-.938,.925,1.209],[.938,.925,1.209],[.782,1.498,.411],[-.782,1.498,.411],[0,1,1],r,sn),i.panel([-.787,1.515,-.807],[.787,1.515,-.807],[.782,1.501,.411],[-.782,1.501,.411],l,t,o);for(let h of[-1,1]){let f=[h,0,0];i.panel([h*.946,.981,-1.552],[h*.938,.925,1.209],[h*.782,1.498,.411],[h*.787,1.512,-.807],f,r,sn),i.panel([h*.964,.951,-1.578],[h*.967,.937,-1.236],[h*.796,1.515,-.634],[h*.785,1.517,-.811],f,t,o),i.line([h*.954,.918,1.232],[h*.78,1.498,.41],.068,t,0,!0),i.line([h*.958,.949,-1.57],[h*.786,1.51,-.796],.079,t,0,!0),i.line([h*.787,1.505,-.814],[h*.782,1.498,.401],.047,t,0,!0),i.line([h*.956,.945,-.345],[h*.789,1.507,-.255],.093,pn,0,!0),i.line([h*.955,.986,-1.53],[h*.955,.915,1.23],.035,s,0,!0),i.line([h*.969,.929,1.24],[h*.969,.78,2.07],.021,pn,0,!0),i.line([h*.56,.958,1.16],[h*.72,.852,1.958],.016,s,0,!0),i.line([h*.177,1.003,1.143],[h*.74,.964,1.123],.024,pn,0,!0),i.b(1.024*h,.993,.88,.188,.062,.115,pn),i.b(1.13*h,1.042,.903,.166,.115,.165,t,0,0,h*.14),i.b(1.13*h,1.046,.833,.154,.092,.032,s,sn,0,h*.14);for(let u of[-.962,-.32,.935])i.line([1.025*h,.869,u],[1.024*h,.673,u],.016,pn,0,!0),i.line([1.024*h,.673,u],[.984*h,.364,u+.031],.014,pn,0,!0);for(let u of[-.765,-.15])i.b(1.028*h,.797,u,.035,.044,.191,s);for(let u of[-1.471,1.388]){i.c(1.016*h,.4,u,.858,.044,.858,790547,0,0,0,ls/2);let p=m=>[1.046*h,.394+Math.sin(m)*.437,u+Math.cos(m)*.437];for(let m=0;m<10;m++)i.line(p(m*ls/10),p((m+1)*ls/10),.044,t,0,!0);i.c(.982*h,.377,u,.753,.201,.753,qb,0,0,0,ls/2),i.c(1.088*h,.377,u,.47,.024,.47,pn,0,0,0,ls/2),i.ring(1.104*h,.377,u,.491,.491,.178,s,0,0,ls/2),i.c(1.127*h,.377,u,.146,.047,.146,s,0,0,0,ls/2);for(let m=0;m<7;m++){let x=2*ls*m/7;i.b(1.116*h,.377+.125*Math.sin(x),u+.125*Math.cos(x),.034,.042,.164,s,0,-x)}}i.b(h*.696,.675,2.193,.539,.197,.128,pn,0,0,h*.256),i.b(h*.693,.679,2.21,.525,.154,.131,e?pn:11059146,sn,0,h*.256),i.b(h*.912,.68,2.145,.066,.135,.151,e?pn:12608293,0,0,h*.256),i.b(h*.731,.789,-2.222,.434,.18,.11,pn,0,0,-h*.124),i.b(h*.731,.797,-2.237,.391,.14,.127,e?pn:9381659,e?0:et,0,-h*.124),i.b(h*.714,.818,-2.304,.242,.031,.021,e?pn:14834233,0,0,-h*.124)}i.b(0,.601,2.253,.862,.327,.091,pn);for(let h=0;h<5;h++)i.b(0,.518+h*.051,2.301,.838,.019,.031,s);i.b(0,.38,2.262,1.79,.176,.161,t,o),i.b(0,.413,-2.268,1.884,.171,.146,t,o),i.b(0,.29,2.297,1.708,.073,.091,pn),i.b(0,.281,-2.248,1.645,.086,.101,pn),i.b(0,.763,-2.279,.974,.045,.03,s),e?i.panel([-.7,.976,1.169],[-.467,1.352,.651],[-.214,1.41,.558],[-.258,.967,1.171],a,790807):(i.label(0,.426,2.349,.407,.152,n),i.label(0,.612,-2.282,.438,.16,n,ls))}var Oe=Math.PI,Ge=3424586,mn=1252644,wr=9146766,Ip=14999492,Gi=15180344,fh=12406820,dh=9977380,Lp=2257785,Dp=7667663,ph=16729886,Ef=12381439,Hs=16765321;function Up(i,t,e){let n=En(1024,1152),r={};[["lift","FREIGHT   /   01"],["store","B1    BLOCK  UTILITIES"],["route","02    SERVICE TUNNEL"],["car","01    FREIGHT LIFT"],["exit","EXIT   BEHIND   YOU"],["storage","B1  /  STORAGE"],["power","DANGER    480 V"],["lock","INTERLOCK"],["bay","B1"],["toP","P2    \u2192"],["toB","\u2190    B1"],["hot","CAUTION    \u2022    HOT"],["east","P2   /   PARKING"],["west","B1   /   UTILITIES"],["main","MAIN  SWITCHBOARD"],["alley","SERVICE  ALLEY"],["left","\u2190    P2"],["right","B1    \u2192"]].forEach(([v,T],_)=>{let E=_%2*512,S=Math.floor(_/2)*128,w=["hot","power","lock"].includes(v);n.fillStyle=w?"#e6a236":_===8?"#ae431b":_===9||_===12?"#105f6f":"#14262f",n.fillRect(E,S,512,128),n.strokeStyle=n.fillStyle=w?"#172024":"#fff1cc",n.lineWidth=3,n.strokeRect(E+8,S+8,496,112),n.font="900 86px Arial,sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(T,E+256,S+69,457),r[v]=v==="bay"?[(E+173)/1024,1-(S+126)/1152,166/1024,124/1152]:[(E+2)/1024,1-(S+126)/1152,508/1024,124/1152]});let o=new ve({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,uniforms:{...t.uniforms,atlas:{value:new dn(n.canvas)}}}),a=new Wt,l=new Wt,c=.15+-4.6,h=new Re;i.add(h);function f(v,T,_,E,S,w=0){a.frame(v,T,_,w,()=>{a.b(0,.09,0,E+.18,.17,.39,mn);for(let R of[-1,1])a.b(0,0,.086*R,E,.055,.085,S,et);for(let R of[-1,1])a.b(.46*E*R,.22,0,.04,.34,.034,Ge)}),e(v,T-.04,_,1.86,S,.32)}function u(v,T,_,E,S){v.b(T,S/2,_,E,S,.105,Gi);for(let w=0;w<9;w++)v.b(T,.16+w*(S/9),_+.058,E+.025,.128,.014,mn,0,0,0,.45)}function p(v,T,_,E,S,w){let R=E*Oe/2;a.frame(v,_,T,R,()=>{for(let L of[-1,1])a.b(L*(S/2+.135),1.42,.04,.3,2.84,.26,mn),u(a,L*(S/2+.12),.19,.191,2.8);a.b(0,2.94,.075,S+.6,.29,.36,Ge),a.b(0,2.785,.198,S,.055,.11,Hs,et),a.b(0,3.31,.106,S+.47,.57,.24,mn),a.b(-S/2-.435,1.316,.145,.31,.58,.218,Ge),a.b(-S/2-.435,1.316,.26,.242,.51,.05,mn),a.b(-S/2-.435,1.44,.29,.186,.083,.04,Hs,et),a.c(-S/2-.435,1.213,.32,.13,.108,.13,Gi,0,Oe/2);for(let L=-7;L<=7;L++)a.b(.19*L,.012,.36,.093,.018,.36,Gi,0,0,-.42)}),l.label(v+.24*E,_+3.314,T,S+.21,.519,r[w],R),e(v+.31*E,_+2.72,T,2.5,Hs,.4)}let m=[0,-4.6].map((v,T)=>{let _=v+.15;p(pe.front,16,_,1,3.2,T?"car":"lift");let E=new Wt;E.b(0,-1.39,0,.11,2.78,3.22,Ge);for(let w=0;w<17;w++)E.b(.024,-.08-w*.161,0,.105,.133,3.2,w>11?3557195:5726565,Q),E.b(.073,-.04-w*.161,0,.027,.021,3.2,wr);E.b(0,-2.724,0,.183,.106,3.26,Gi);for(let w of[-1,1])E.b(.103,-1.38,w*1.49,.076,2.7,.049,mn);let S=E.mesh(t);return i.add(S),S.position.set(-27.53,_+2.79,16),S}),x=new Wt,g=new Wt;x.b(-29.41,-.096,16,3.87,.192,3.36,Ge),x.b(-29.41,2.77,16,3.87,.121,3.37,Ge),x.b(-31.36,1.37,16,.13,2.8,3.36,5465438,Q);for(let v=-7;v<=7;v++)x.b(-31.26,1.37,16+v*.216,.077,2.71,.067,Ge),x.b(-29.42,.004,16+v*.189,3.68,.009,.048,2173744);x.b(-31.19,1.66,16,.09,.89,2.72,mn),g.label(-31.13,1.84,16,2.48,.43,r.car,Oe/2),g.label(-31.13,1.471,16,1.76,.242,r.exit,Oe/2);for(let v of[-1,1]){let T=16+v*1.62;x.b(-29.41,.503,T,3.77,1.01,.122,4544347,Q),x.b(-29.41,2.52,T,3.77,.45,.122,Ge),x.b(-29.41,1.014,T-v*.069,3.74,.081,.14,Gi);for(let _=0;_<24;_++)x.b(-31.23+.158*_,1.62,T,.028,1.47,.039,mn);for(let _=0;_<3;_++)x.b(-31.2+_*1.76,1.36,T,.105,2.73,.16,Ge);x.b(-29.48,2.658,16+v*.71,2.68,.058,.14,Hs,et),x.b(-29.42,.012,16+v*1.31,3.6,.017,.076,Gi),a.b(-29.49,-.61,T+v*.32,4.12,8.64,.18,mn);for(let _=0;_<10;_++)a.b(-29.5,-4.36+_*.771,T+v*.208,3.65,.061,.082,_%3===0?Hs:wr,_%3===0?et:0);for(let _ of[-30.89,-28.09])a.b(_,-.61,T+v*.19,.15,8.26,.15,dh)}a.b(-31.55,-.55,16,.22,8.62,4.12,mn),a.b(-27.59,-.76,16,.16,1.82,3.49,Ge);let d=new Re;d.add(x.mesh(t),g.mesh(o)),i.add(d);for(let v of Lr)a.b(v.x,c-.104,v.z,v.w,.208,v.d,6777705,Q),a.b(v.x,-.218,v.z,v.w,.274,v.d,3489863,Q);for(let v of No)a.b(v.x,c+2.1,v.z,v.w,4.31,v.d,6842214,Q);for(let v of[-10,10]){let T=v===10?-6.5:16;a.b(v,c+3.55,T,.36,1.62,3.27,Ge),p(v,T,c,Math.sign(v),3,"route"),l.label(v-.21*Math.sign(v),c+3.11,T,2.6,.48,v===10?r.east:r.west,-Math.sign(v)*Oe/2)}let b=[-1,1].map(v=>{let T=new Wt;for(let[E,S]of[[-10,16],[10,-6.5]]){T.b(E,1.39,S+v*.748,.29,2.8,1.51,4740699,Q);for(let w of[-1,1]){T.b(E+w*.159,1.895,S+v*.76,.058,.56,.91,mn);for(let R=-3;R<=3;R++)T.b(E+w*.198,1.89,S+v*.76+R*.116,.04,.56,.056,Ge);T.b(E+w*.17,1.124,S+v*.75,.099,.11,1.26,wr),T.b(E+w*.174,1.36,S+v*.088,.064,2.72,.119,Gi);for(let R=0;R<8;R++)T.b(E+w*.21,.23+R*.32,S+v*.088,.024,.133,.129,mn,0,.35)}}let _=T.mesh(t);return _.position.y=c,h.add(_),_}),y=[ph,Dp].map(v=>{let T=new Wt;for(let[E,S]of[[-10,16],[10,-6.5]])T.b(E+Math.sign(E)*.29,c+2.96,S,.085,.084,2.62,v,et);let _=T.mesh(t);return h.add(_),_});for(let{x:v,z:T,w:_,d:E,h:S,kind:w}of Lo){if(a.frame(v,c,T,0,()=>{if(a.b(0,.009,0,_+.13,.016,E+.114,2435884,Q),w==="rack"){for(let R of[-1,1])for(let L of[-1,1])a.b(R*(_/2-.055),S/2,L*(E/2-.055),.118,S,.118,Lp);for(let R=0;R<3;R++){let L=.18+R*1.025;a.b(0,L,0,_,.134,E,fh);let D=Math.floor(_/1.02);for(let N=0;N<D;N++){let H=.45+(N+3*R)%4*.097,V=-_/2+(N+.5)*_/D;a.b(V,L+.07+H/2,0,_/D-.109,H,E-.27,(R+N)%3?10517326:6321512,Q),a.b(V,L+.07+H/2,E/2-.125,.113,H,.033,12496519),a.b(V+.227,L+.218,E/2-.122,.21,.145,.036,Ip)}}}else if(w==="switchboard"){let R=Math.round(_/1.2);a.b(0,1.51,0,_,3,E,Ge);for(let L=0;L<R;L++){let D=-_/2+(L+.5)*_/R;a.b(D,1.56,-E/2,_/R-.036,2.91,.067,7832960,Q),a.b(D,2.36,-E/2-.05,.66,.358,.048,mn),a.b(D-.14,2.37,-E/2-.077,.219,.175,.027,Ef,et);for(let N=0;N<3;N++)a.b(D+.107+N*.075,2.31,-E/2-.084,.037,.088,.029,N===2?ph:Dp,et);a.b(D,1.72,-E/2-.09,.29,.374,.119,mn),a.b(D,1.8,-E/2-.16,.204,.087,.067,fh),a.b(D+.45,1.37,-E/2-.12,.041,.35,.093,mn);for(let N=0;N<5;N++)a.b(D,.42+N*.09,-E/2-.051,.74,.041,.04,Ge);a.c(D,3.53,0,.17,1.12,.17,wr)}}else if(w==="column"){a.b(0,2.06,0,_,4.12,E,7895417,Q),a.b(0,1.65,0,_+.026,.96,E+.026,fh);for(let R=0;R<6;R++)a.b(0,.133+.177*R,0,_+.04,.18,E+.04,R%2?Gi:mn)}else{a.b(0,S/2,0,_,S,E,10055240,Q);for(let R of[-1,1])a.b(R*(_/2-.081),S/2,0,.141,S+.023,E+.041,12883813),a.b(0,S/2,R*(E/2-.081),_+.041,S+.023,.141,12292191),a.b(R*.221*_,S/2,0,.05,S+.048,E+.056,Ge),a.line([-.37*_,.13,R*(E/2+.026)],[.37*_,S-.13,R*(E/2+.026)],.082,12028761,0,!0)}}),w==="switchboard"){l.label(v,c+3.48,T-.74,3.87,.49,r.main,Oe);for(let R of[-1,1])l.label(v+R*_*(.5-1.5/Math.round(_/1.2)),c+1.25,T-.71,.76,.262,r.power,Oe)}if(w==="rack"&&l.label(v,c+3.19,T+.73,3.15,.43,r.storage),w==="column")for(let R of[-1,1])l.label(v+R*.409,c+1.65,T,.71,.67,r.bay,R*Oe/2),l.label(v,c+1.65,T+R*.409,.71,.67,r.bay,R<0?Oe:0)}for(let v of[-23,-15])for(let T of[11.4,16,20.6])f(v,c+3.57,T,2.79,v<-20?Hs:Ef,Oe/2);for(let v of[-26.4,-21.75,-15.75,-11.31])a.b(v,c+3.94,16,.31,.349,13.94,Ge);for(let v of[-1,1]){a.b(-18.75,c+.007,16+v*1.33,17.48,.012,.074,Gi);for(let T=0;T<3;T++)a.c(-18.75,c+3.61,16+v*(1.74+T*.34),.194,17.47,.194,T===0?dh:wr,0,0,0,Oe/2);for(let T=0;T<2;T++)a.b(-18.75+v*8.716,c+1.41,11.8+T*8.4,.078,.77,4.69,fh)}l.label(-10.094,c+1.462,11.75,3.42,.664,r.store,-Oe/2),l.label(-27.399,c+1.462,11.75,3.06,.664,r.alley,Oe/2);function M(v,T,_,E){a.frame(v,c,T,E,()=>{a.b(0,.006,0,_,.011,.443,Ge);for(let w=0;w<Math.floor(_*4);w++)a.b(-_/2+.126+w*.25,.014,0,.053,.008,.39,mn);for(let w of[-1,1])a.b(0,.009,w*1.183,_,.015,.064,Gi),a.b(0,.904,w*1.477,_,.25,.057,Lp),a.b(0,1.09,w*1.475,_,.059,.064,Ip),a.c(0,2.48,w*1.355,.17,_,.17,w<0?dh:wr,0,0,0,Oe/2),a.c(0,2.83,w*1.382,.107,_,.107,wr,0,0,0,Oe/2);let S=Math.ceil(_/4.45);for(let w=0;w<S;w++){let R=-_/2+(w+.5)*_/S;for(let L of[-1,1])a.b(R,1.76,L*1.432,.14,3.52,.139,Ge),a.c(R,2.48,L*1.355,.233,.12,.233,mn,0,0,0,Oe/2),a.b(R,.33,L*1.34,.24,.081,.063,Hs,et);a.b(R,3.42,0,.31,.21,3,Ge),a.b(R,3.26,0,.116,.083,1.914,Ef,et)}})}M(-7.25,16,5.5,0),M(-3,4.75,19.5,Oe/2),M(4.25,-6.5,11.5,0);for(let[v,T]of[[-3,16],[-3,-6.5]])f(v,c+3.31,T,1.98,Hs);l.label(-1.536,c+1.72,16,2.13,.822,r.left,-Oe/2),l.label(-3,c+1.72,-7.963,2.13,.822,r.toP),l.label(-4.46,c+1.72,-6.5,2.13,.822,r.toB,Oe/2),l.label(-3,c+1.72,17.46,2.13,.822,r.right,Oe);for(let v of[-1,1]){for(let _ of[1,8.5])a.b(-3+v*1.44,c+1.73,_,.158,.654,1.49,Ge),l.label(-3+v*1.352,c+1.73,_,1.39,.535,_===1?v===1?r.left:r.toP:v===1?r.right:r.toB,-v*Oe/2);let T=-3+v*1.329;a.c(T,c+2.09,4.75,.101,.83,.101,dh),a.c(T-v*.093,c+1.74,4.75,.208,.28,.208,Ge,0,0,0,Oe/2),a.ring(T-v*.231,c+1.74,4.75,.47,.47,.21,ph,0,0,Oe/2),a.b(T-v*.231,c+1.74,4.75,.062,.388,.051,ph)}return h.add(a.mesh(t),l.mesh(o)),v=>{d.position.y=.15+v.height,m.forEach((_,E)=>{let w=v.height===(E?-4.6:0)?v.door:0;_.visible=w<1,_.scale.y=Math.max(.001,1-w)});let T=v.tunnel;b.forEach((_,E)=>{_.position.z=(E?1:-1)*1.64*T*T*(3-2*T),_.visible=!v.linked}),y[0].visible=!v.linked,y[1].visible=v.linked}}var mh=Math.PI,kn=15135733,Ln=16761189,Af=2562073,gh=8730916,Wi=1185565,Da=4454111,Cf=16746287,Rf=16772028,Ua=1,Me=2,xh=3,Yb=4,Zb=5,Jb=7;function Kb(){let i=En(1024,512);i.textAlign="center",i.textBaseline="middle";function t(n,r,s,o){let a=i.createLinearGradient(0,n,0,n+r);a.addColorStop(0,o),a.addColorStop(.47,s),a.addColorStop(1,o),i.fillStyle=a,i.fillRect(0,n,1024,r)}t(0,199,"#034341","#02171d"),i.fillStyle="#e2fff2",i.shadowColor="#1dfde3",i.shadowBlur=18,i.font="italic bold 162px Georgia,serif",i.fillText("Night Owl",512,103,770),i.shadowBlur=0;for(let n of[72,952])i.fillStyle="#ffce72",i.font="74px serif",i.fillText("\u2726",n,100);t(202,152,"#fff3c7","#e29f59"),i.fillStyle="#7f231d",i.fillRect(10,213,105,130),i.fillStyle="#fff1c3",i.font="bold 62px Arial,sans-serif",i.fillText("A1",62,280),i.fillStyle="#341a19",i.font="bold 69px Arial,sans-serif",i.fillText("STRATOSPHERIC DOGFIGHT",566,255,850),i.font="bold 38px monospace",i.fillText("T R O N N A L D    /    3 : 0 2",566,316),t(358,154,"#b73528","#641817"),i.fillStyle="#ffebb6",i.font="bold 101px Georgia,serif",i.fillText("45",512,440);let e=new dn(i.canvas);return e.anisotropy=4,e}var $b=`
attribute vec4 coat;
varying vec4 paint;
varying vec3 N,P,W;
varying vec2 st;
void main(){
  paint=coat; st=uv; P=position;
  N=normalize(mat3(modelMatrix)*normal);
  W=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,jb=`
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
}`;function Np(i,t,e){let{x:n,z:r}=js,s=new ve({vertexShader:$b,fragmentShader:jb,uniforms:{artwork:{value:Kb()},noiseMap:t.uniforms.noiseMap,flash:t.uniforms.flash,running:{value:0},beat:{value:0},playhead:{value:0}}}),o=new Re;o.position.set(n,Ke(n),r),o.rotation.y=mh,i.add(o);let a=new Wt,l=new Wt,c=new pr(.5,.5,1,64);function h(g,d,b,y,M,v,T,_=0){g.shape(c,d,b,y,2*M,v,2*M,T,_,mh/2)}let f=1.392;function u(g,d,b,y,M,v=!0){let T=new Ns(g,b,9,54,mh);if(a.shape(T,0,f,d,1,1,1,y,M),v)for(let _ of[-1,1])a.c(_*g,(f+.14)/2,d,2*b,f-.14,2*b,y,M)}function p(g,d,b,y,M,v){a.shape(new Ns(b,y,8,54),0,g,d,1,1,1,M,v)}a.b(0,.74,-.045,1.092,1.304,.693,gh,Ua),h(a,0,f,-.045,.546,.692,gh,Ua),a.b(0,.057,0,1.032,.114,.747,Wi);for(let[g,d,b,y]of[[.115,1.136,.783,kn],[.159,1.146,.808,Af],[.197,1.118,.8,Ln]])a.b(0,g,0,d,.044,b,y,y===Af?Ua:Me);a.b(0,.8,.307,1.017,1.23,.037,Wi),h(a,0,f,.303,.528,.043,Wi),u(.541,.319,.019,kn,Me),u(.512,.332,.013,Ln,Me),u(.47,.334,.039,Da,xh),u(.419,.345,.015,kn,Me),u(.39,.344,.014,Cf,xh),u(.366,.345,.01,Ln,Me);for(let g of[-1,1]){for(let d of[.249,.275,.865,1.061,1.386])a.b(.464*g,d,.346,.194,d===.249?.072:.023,.09,kn,Me);a.b(.465*g,.882,.344,.156,.259,.084,gh,Ua);for(let d=0;d<5;d++)a.b(.465*g,.832+d*.037,.395,.126,.014,.025,Ln,Me);for(let d of[-1,1])a.b(g*.546,.766,d*.225,.015,1.101,.022,Ln,Me);for(let d=0;d<7;d++)a.b(g*.547,.36+.046*d,-.077,.018,.021,.34,Wi);for(let d of[.235,.847,1.292])for(let b of[-.27,.27])a.s(g*.549,d,b,.025,.034,.034,kn,Me)}for(let g of[-1.23,-.74,0,.74,1.23])for(let d of[-.025,0,.025]){let b=g+d;a.b(.459*Math.sin(b),f+.459*Math.cos(b),.365,.012,.176,.058,d===0?Ln:kn,Me,0,0,-b)}for(let g=-2;g<=2;g++)a.b(g*.026,1.88,.395,.021,.137-.031*Math.abs(g),.04,Ln,Me);let m=1.318;h(a,0,m,.329,.311,.027,604984),p(m,.346,.305,.013,Ln,Me),p(m,.347,.284,.009,Da,xh),h(a,0,m,.345,.272,.025,Wi),h(l,0,0,0,.255,.018,Wi,Zb),h(l,0,0,.012,.096,.01,14301218),h(l,0,0,.02,.082,.008,15554354);for(let g of[-1,1])for(let d=0;d<3;d++)l.b(0,g*(.045+d*.009),.027,.092-d*.015,.004,.005,Rf);l.label(0,.009,.029,.127,.055,[.385,.001,.23,.295]),h(l,0,0,.034,.012,.012,Ln,Me);let x=l.mesh(s);x.position.set(0,m,.369),o.add(x),h(a,.279,1.473,.373,.053,.082,kn,Me),h(a,.279,1.473,.415,.032,.015,Af),a.line([.279,1.473,.431],[.223,1.304,.432],.018,kn,Me),a.line([.223,1.304,.432],[.148,1.227,.424],.018,kn,Me),a.b(.149,1.227,.422,.044,.078,.032,Rf,0,0,0,-.81),a.b(.133,1.211,.438,.043,.02,.013,10625812,0,0,0,-.81),a.b(0,1.655,.359,.562,.126,.065,Ln,Me),a.label(0,1.655,.409,.541,.104,[0,.615,1,.38]);for(let g of[-1,1])for(let d=0;d<3;d++)a.b(g*(.291-.019*d),1.608+d*.036,.39,.041-d*.009,.013,.023,kn,Me);a.b(0,.977,.356,.823,.198,.123,gh,Ua),a.b(0,.981,.414,.789,.164,.036,Ln,Me),a.label(0,.988,.437,.745,.118,[0,.315,1,.283]),a.b(0,.897,.408,.782,.058,.077,Wi);for(let g=-12;g<=12;g++)a.b(g*.03,.897,.45,.022,.03,.014,Math.abs(g)>9?Cf:Da,Jb);a.b(0,.808,.387,.792,.113,.15,kn,Me),a.b(0,.822,.454,.752,.081,.056,Wi);for(let g=-8;g<=8;g++)a.b(g*.043,.823,.488,.037,.058,.072,(g+8)%5===0?11871773:Rf,0,-.32);a.b(0,.482,.332,.697,.56,.02,Wi,Yb);for(let g of[-1,1]){a.b(g*.348,.482,.342,.027,.579,.048,Ln,Me);for(let d=-5;d<=5;d++){let b=d*.117,y=Math.max(-.273,-.335-b),M=Math.min(.273,.335-b);a.line([g*(b+y),.484+y,.356],[g*(b+M),.484+M,.356],.009,Ln,Me,!0)}for(let d=0;d<2;d++)a.b(g*(.292+d*.031),.485,.374,.015,.554,.041,kn,Me);h(a,.459*g,.703,.376,.055,.048,kn,Me),h(a,.459*g,.703,.403,.04,.015,Ln,Me),a.b(.459*g,.703,.415,.012,.056,.01,Wi)}h(a,0,.487,.369,.085,.051,kn,Me),h(a,0,.487,.402,.072,.021,1912374),p(.487,.418,.061,.006,Cf,xh);for(let g=-2;g<=2;g++)a.b(g*.015,.487,.421,.009,.078-Math.abs(g)*.021,.015,Ln,Me);o.add(a.mesh(s));for(let g of[-1,1])e(n+g*.469,1.326,r-.419,.71,Da,.19);return e(n,2.02,r-.411,.89,Da,.24),(g,d,b)=>{s.uniforms.running.value=+g,s.uniforms.playhead.value=d,s.uniforms.beat.value=b,x.rotation.z=-(d*.75%1)*2*mh}}var qe=Math.PI,Ti=3160126,Na=1383973,Pf=10266533,Gs=13933880,So=14142896,bh=1665144,Fa=10175773,yh=13236991,Ws=16767371;function Qb(){let i=En(1024,1024),t={};function e(o,a,l,c,h,f,u,p="#ffedc3"){i.fillStyle=u,i.fillRect(l,c,h,f),i.textAlign="center",i.textBaseline="middle",i.font="900 "+Math.floor(f*.77)+"px Arial, sans-serif",i.fillStyle=p,i.fillText(a,l+h*.5,c+f*.54,h*.89),t[o]=[(l+2)/1024,1-(c+f-2)/1024,(h-4)/1024,(f-4)/1024]}let n="#124557",r="#923b1d",s="#17232c";e("down","P2   \u2193   LOWER PARKING",0,0,1024,132,s),e("turn","P2   \u2192",0,132,512,138,n),e("up","\u2190   P1",512,132,512,138,n),e("door","SERVICE   02",0,270,640,106,s),e("lock","LOCKED",640,270,384,106,"#801c14"),e("A","A",0,376,196,184,n),e("B","B",196,376,196,184,r),e("p2","P2",392,376,346,184,s),e("out","P1  \u2191",738,376,286,184,n);for(let o of Pr)e("n"+o.n,String(o.n).padStart(2,"0"),(o.n-1)%5*204,560+Math.floor((o.n-1)/5)*116,204,116,o.z<Yt.end?n:r);return{map:new dn(i.canvas),uv:t}}function Fp(i,t,e,n){let r=Qb(),s=new Wt,o=new Wt,{top:a,end:l,half:c,edge:h,outside:f,inside:u,landing:p}=Yt,m=(u+f)/2,x=-4.6+.15;function g(_,E,S,w,R,L,D=0){s.label(_,E,S,w,R,r.uv[L],D)}function d(_,E,S,w,R,L=0){o.frame(_,E,S,L,()=>{o.b(0,.089,0,w+.23,.136,.33,Ti);for(let D of[-1,1])o.b(0,0,.087*D,w,.055,.056,R,et)}),n(_,E-.052,S,1.98,R,.29)}o.frame(h,0,a,-qe/2,()=>{o.b(0,3.115,0,3.46,.52,.42,Na);for(let _=0;_<4;_++)o.b(0,2.793+_*.121,.164,2*c,.104,.146,Pf);o.b(0,2.706,.142,2*c,.056,.26,Gs),o.b(0,2.669,.189,2.51,.029,.09,Ws,et);for(let _ of[-1,1]){o.b(_*(c+.083),1.542,.065,.195,2.81,.28,Ti),o.b(_*(c+.125),1.526,.211,.221,2.751,.091,Gs);for(let E=0;E<9;E++)o.b(_*(c+.125),.285+.304*E,.267,.245,.117,.024,Na,0,0,0,.48*_)}for(let _=-6;_<=6;_++)o.b(_*.192,.153,.33,.106,.014,.294,Gs,0,0,-.39)}),g(h-.257,3.049,a,2.97,.413,"down",-qe/2),n(h-.243,2.54,a,2.4,Ws,.46);let b=[[.003,1.148,.012,.074,Gs],[.091,1.3,.185,.146,Ti],[.88,1.354,.28,.065,bh],[1.065,1.34,.045,.082,So],[1.199,1.289,.053,.074,Pf],[2.776,1.232,.071,.082,Fa]];function y(_,E,S,w,R,L){let D=Math.atan2(R-w,S),N=Math.hypot(R-w,S);o.frame(_,.15+w,E,L,()=>{let H=(V,j,W,ot,ft,xt=0)=>{o.b(S/2,(R-w)/2+V,j,N,W,ot,ft,xt,0,0,D)};H(-.091,0,.171,2*c,7172209,Q),H(3.281,0,.208,2*c,3751749,Q);for(let V of[-1,1]){for(let[j,W,ot,ft,xt]of b)H(j,V*W,ot,ft,xt);for(let j=0;j<5;j++){let W=(j+.5)/5;o.b(W*S,W*(R-w)+.37,V*1.335,.158,.066,.09,Ws,et)}}for(let V=0;V<Math.floor(N*2);V++){let j=(V+.5)/Math.floor(N*2);o.b(j*S,j*(R-w)+.002,0,.038,.013,2.06,4410705,Q,0,0,D)}})}y(h,a,u-h,0,p,0),y(m,a+c,l-a-2*c,p,-4.6,-qe/2);for(let _ of[...Uo,...Fh]){let{x:E,z:S,w,d:R,h:L,bottom:D}=_;o.b(E,(D+L)/2+.15,S,w,L-D,R,5791073,Q)}o.b(m,p+.055,a,2*c,.19,2*c,6711913,Q),o.b(m,p+3.427,a,2*c,.2,2*c,Ti),o.b((f+Ne.east)/2,x-.098,l,f-Ne.east,.196,2*c,6841958,Q),o.b((f+Ne.east)/2,x+3.392,l,f-Ne.east,.204,2*c,Ti),o.b(27.03,x+3.826,l,.19,1.074,2*c,5002844,Q);let M=u-Ne.east,v=(u+Ne.east)/2;for(let _ of[-1,1])for(let[E,S,w,R,L]of b)o.b(v,x+E,l+_*S,M,w,R,L);for(let{z:_,sign:E,y:S}of Ir){let L=function(D,N,H,V,j=0,W=R,ot=qe/2,ft){let xt=new jn(1,H,Math.ceil(ot*16)),{position:Ht,normal:Vt,uv:ue}=xt.attributes;for(let J=0;J<Ht.count;J++){let nt=W+(.5-ue.getX(J))*ot,B=Math.sin(nt),G=Math.cos(nt);Ht.setXYZ(J,D*B,Ht.getY(J),D*G),Vt.setXYZ(J,-B,0,-G)}(ft?s:o).shape(xt,u,w+N,_,1,1,1,V,j,0,0,0,ft?r.uv[ft]:void 0),xt.dispose()};var T=L;let w=S+.15,R=qe/2-E*qe/4;L(xi,1.65,3.46,5791073,Q);for(let[D,N,H,V,j]of b){let W=c+N-V/2;if(D>.02&&L(W,D,H,j),D<.2){let ot=new _a(W,W+V,28,1,E<0?0:-qe/2,qe/2);o.shape(ot,u,w+D+H/2,_,1,1,1,j,0,-qe/2),ot.dispose()}}for(let D of[-1,1]){let N=R+D*.387;L(xi-.026,1.72,.84,Ti,0,N,.702),L(xi-.043,1.72,.75,16777215,_f,N,.67,D===-1?"turn":"up")}for(let D=0;D<4;D++){let N=R+(D-1.5)*.396;L(xi-.039,.37,.073,Ws,et,N,.063)}o.c(u,w+1.57,_,.31,3.22,.31,Ti);for(let D of[.29,.55,.81,1.07])o.c(u,w+D,_,.32,.11,.32,Gs)}d(30.02,2.02,a,1.69,Ws,qe/2),d(m,p+3.141,a,1.83,yh),d(m,-.19,-11.37,1.67,Ws),d(m,x+3.17,l,1.63,Ws),d(28.84,x+3.15,l,1.77,yh,qe/2),o.b(18.45,x-.1,l,16.9,.2,34,6645866,Q),o.b(18.45,-.049,l,16.93,.114,34,4277836,Q);for(let _ of[-22,-19.3,-16.6,-13.9,-11.2,-8.5,-4.5,-1.8,.9,3.6,6.3,9]){for(let E of[12.84,24.06])o.b(E,x+.006,_,5.17,.011,.077,So);o.b(18.45,x+.004,_,5.99,.008,.023,3422010)}for(let _ of Pr){let E=_.side?1:-1,S=E>0?26.883:10.017,w=_.z<l?bh:Fa;o.b(S,x+1.381,_.z,.052,.903,2.707,w),o.b(S,x+1.925,_.z,.062,.073,2.71,So),o.b(_.x+1.899*E,x+.068,_.z,.185,.14,1.58,4475725,Q);for(let R of[-1,1])o.b(_.x+1.899*E,x+.144,_.z+.48*R,.191,.021,.251,Gs);g(S-.038*E,x+1.386,_.z,1.23,.687,"n"+_.n,-E*qe/2)}for(let _ of[-1,1]){let E=l+_*16.966,S=_<0?bh:Fa;o.b(18.45,x+1.38,E,16.85,.92,.092,S),o.b(18.45,x+1.93,E,16.85,.071,.094,So),g(18.45,x+2.27,E-_*.068,3.07,1.62,"p2",_<0?0:qe);for(let w of[12.68,24.22]){o.b(w,x+2.39,E-.087*_,3.38,1.211,.123,Ti);for(let R=0;R<8;R++)o.b(w,x+1.92+.135*R,E-.163*_,3.21,.055,.112,Na)}for(let w=0;w<6;w++){let R=l+_*(3.28+w*2.19);o.b(18.45,x+.01,R,.09,.012,.94,Gs)}for(let w of[16.67,20.28]){let R=w<18?-1:1;o.b(w,x+.012,l+_*6,.153,.013,1.51,So);for(let L of[-1,1])o.b(w+L*.218,x+.013,l+_*6+R*.569,.135,.015,.714,So,0,L*R*.752)}}for(let _=0;_<6;_++){let E=-20.665+_*5.67;for(let S of[14,18.45,22.9])d(S,x+3.62,E,2.24,S===18.45||E<l?yh:Ws,qe/2)}for(let _ of[11.32,16.63,20.27,25.58]){for(let E of[-.14,.14])o.c(_+E,x+3.766,l,.14,33.95,.14,E<0?Fa:Ti,0,qe/2);for(let E=0;E<11;E++)o.b(_,x+3.671,-22+E*3.11,.54,.06,.095,Pf)}for(let _ of[-19.3,-11.2,-1.8,6.3]){o.b(18.45,x+4.057,_,16.93,.56,.74,5725797,Q),o.b(18.45,x+.011,_,1.64,.018,.321,Na);for(let E=-8;E<=8;E++)o.b(18.45+E*.091,x+.022,_,.033,.019,.3,Ti)}for(let{x:_,z:E,w:S}of Ro){let w=E<l?bh:Fa;o.b(_,x+2.09,E,S,4.18,S,9670795,Q),o.b(_,x+3.681,E,S+.38,.26,S+.38,7828849,Q),o.b(_,x+.585,E,S+.023,1.17,S+.023,Na),o.b(_,x+1.68,E,S+.02,1.036,S+.02,w);for(let R=0;R<4;R++)o.b(_,x+.23+.244*R,E,S+.038,.107,S+.038,Gs);for(let R of[-1,1])g(_,x+1.71,E+R*.375,.62,.66,E<l?"A":"B",R>0?0:qe),g(_+R*.373,x+1.71,E,.608,.389,"p2",R*qe/2)}for(let _ of Co)o.b(_.x,x+.013,_.z,4.47,.019,2.044,2435628,Q),o.frame(_.x,x+.013,_.z,_.side?-qe/2:qe/2,()=>Mo(o,_.paint,!1,e.plate));for(let{x:_,z:E,w:S,d:w,h:R}of Po)o.frame(_,x,E,0,()=>{o.b(0,R/2,0,S,R,w,9003844,Q);for(let L of[.103,R-.097])o.b(0,L,0,S+.055,.123,w+.059,11634003);o.b(.256*S,R/2,0,.045,R+.04,w+.091,Ti);for(let L of[-1,1])o.b(L*(S*.5-.113),R*.5,0,.121,R+.025,w+.053,11370837),o.b(0,R*.5,L*(w*.5-.115),S+.059,R+.023,.121,11634268),o.line([-.38*S,.15,L*(w/2+.024)],[.38*S,R-.15,L*(w/2+.024)],.074,12094554,0,!0),o.line([L*(S/2+.024),.15,-.38*w],[L*(S/2+.024),R-.15,.38*w],.074,12094554,0,!0);o.label(0,R*.653,w*.5+.058,S*.52,.212,e.electric)});g(26.863,x+3.678,l,2.038,.611,"out",-qe/2);for(let _ of[-1,1])o.b(26.883,x+1.64,l+_*1.41,.099,3.27,.071,yh,et);i.add(o.mesh(t)),i.add(s.mesh(new ve({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,uniforms:{...t.uniforms,atlas:{value:r.map}}})))}var Vn=Math.PI,on=1448735,an=3291457,Dn=11384498,_h=1316120,hs=12333092,Hn=15181097,ui=2251662,If=12709375,za=16767634,Tr=13287330;function zp(i,t,e,n){let r=new Wt,{x:s,carZ:o,parts:a,bay:l,rise:c}=Ft,h=.15,f=h+c,[u,p,m,x]=kh;function g(b,y,M,v,T,_=0){r.frame(b,y,M,_,()=>{r.b(0,.065,0,v+.14,.09,.29,an);for(let E of[-.076,.076])r.b(0,0,E,v,.052,.052,T,et)}),n(b,y-.06,M,2.3,T,.33)}function d(b,y,M,v){r.b(b,y+.145,M,.195,.29,.155,v),r.b(b,y+.305,M,.145,.044,.116,v),r.b(b+.045,y+.347,M,.074,.04,.09,on),r.b(b,y+.15,M+.08,.162,.113,.011,Tr),r.b(b,y+.164,M+.088,.157,.035,.007,ui)}r.b(s,.144,17.375,7.78,.024,16.65,7566452,Q),r.b(s,4.692,22.12,8.48,.18,7.66,4804436,Q),r.b(s,3.89,l+.04,7.8,1.61,.26,an);for(let b of[-1,1]){let y=b<0,M=y?a:l,v=y?za:If;r.frame(s,0,M,y?0:Vn,()=>{for(let _ of[-1,1]){let E=_*(Ft.width*.5+.055);r.b(E,1.69,0,.16,3.16,.32,on),r.b(E,1.69,.16,.119,3.12,.06,Dn);for(let S=0;S<4;S++)r.b(E,.31+S*.22,.195,.12,.1,.013,Hn)}r.b(0,3.25,0,6.28,.5,.37,on);for(let _=0;_<6;_++)r.b(0,2.87+_*.097,.17,5.94,.083,.105,6515041);r.b(0,2.804,.153,6,.065,.16,an),r.b(0,2.777,.196,5.77,.027,.047,v,et),r.b(0,3.111,.24,1.77,.51,.09,on),r.label(0,3.111,.289,1.68,.45,y?e.parts:e.bay),r.b(0,.161,0,5.94,.01,.134,Dn);for(let _=-10;_<=10;_++)r.b(_*.275,.164,-.21,.165,.014,.127,Hn,0,0,-.37)}),g(s+b*2.12,3.3,16,1.72,za,Vn/2);let T=s+b*3.86;for(let[_,E]of[[11.28,4.44],[22.09,7.18]])r.b(T,.7,_,.074,1.1,E,2966091,Q),r.b(T,1.37,_,.08,.147,E,hs),r.b(T,1.502,_,.081,.052,E,Tr),r.b(T,.225,_,.12,.15,E,on),r.line([T-b*.067,2.69,_-E/2],[T-b*.067,2.69,_+E/2],.049,Hn);r.b(s+b*1.342,.163,21.87,.08,.012,6.32,Hn),r.b(s+b*1.69,.163,24.995,.73,.012,.08,Hn),r.b(s+b*2.59,4.48,22,.146,.25,7.31,an);for(let _ of[20.06,24.19])g(s+b*2.59,4.22,_,2.43,If,Vn/2)}for(let b of[11.38,13.2,15.77,18.04,21.09,23.68])r.b(s,.157,b,7.65,.002,.023,4605256,Q);for(let b of[-2.71,2.71])r.b(s+b,.1575,17.35,.021,.003,16.59,4736322,Q);for(let[b,y,M,v]of[[.08,20.56,1.05,.6],[-.36,20.62,.42,.32],[.2,20.81,.32,.25],[.56,20.67,.22,.19],[-.21,21.07,.21,.14],[-.29,21.25,.1,.08],[-2,23.07,.26,.22],[2.26,19.84,.36,.29],[2.36,19.97,.14,.2]])r.c(s+b,.16,y,M,.003,v,.2<M?3881010:4670530,Q,0,y);r.b(s,.161,19.29,2.09,.009,.32,on);for(let b=-13;b<=13;b++)r.b(s+.075*b,.169,19.29,.03,.012,.3,an);r.b(s,1.08,25.67,7.72,1.83,.075,2702921,Q),r.b(s,1.99,25.65,7.74,.18,.065,hs),r.b(s,2.146,25.65,7.74,.046,.065,Tr),r.label(s,1.38,25.618,3.24,.56,e.shop,Vn),r.label(-10.436,2.084,23.08,2.015,.6,e.service,-Vn/2),g(s,4.195,19.17,3.52,If),g(s,3.99,25.14,2.45,za),r.frame(u.x,0,u.z,0,()=>{r.b(0,.66,-.36,7.69,1,.21,on),r.b(0,1.164,0,7.68,.106,.932,9397824,Q),r.b(0,1.132,.455,7.68,.036,.041,Dn),r.b(0,1.984,-.392,7.67,1.55,.12,an);for(let b of[-1,1]){let y=b*1.69;r.b(y,.686,0,1.723,.88,.882,6429209);for(let v of[-.69,.69])r.c(y+v,.24,.322,.18,.104,.18,_h,0,Vn/2),r.b(y+v,.69,.45,.047,.83,.04,Dn);for(let v=0;v<6;v++){let T=.334+v*.136;r.b(y,T,.425,1.315,.127,.069,hs),r.b(y,T+.024,.471,1.16,.028,.044,Dn)}r.b(y,1.96,-.313,1.74,1.28,.049,2437691);for(let v=0;v<8;v++){let T=y+b*(v*.192-.678),_=.772-v*.055;r.ring(T,2.39,-.248,.115,.115,.112,Dn),r.c(T,2.41,-.258,.04,.113,.04,on,0,Vn/2),r.b(T,2.35-_*.5,-.252,.042,_,.032,Dn);for(let E of[-1,1])r.b(T+.038*E,2.34-_,-.252,.032,.098,.042,Dn,0,0,0,E*.25)}let M=b*3.18;for(let v of[-.593,.593])r.b(M+v,1.455,-.065,.064,2.59,.74,an);for(let v=0;v<5;v++){let T=.231+.497*v;if(r.b(M,T,-.063,1.18,.062,.73,7765372),r.b(M,T,.31,1.16,.057,.028,Hn),v<2)r.b(M,T+.211,0,1.04,.35,.644,8414022,Q),r.b(M,T+.234,.325,.31,.11,.015,Tr);else for(let _=0;_<4;_++)d(M+(_-1.5)*.256,T+.034,.112,[ui,hs,Hn][(v+(_>>1))%3])}r.b(M,2.593,.234,1.14,.267,.074,an),r.label(M,2.593,.276,.91,.24,e.oil),r.b(b*.773,.641,.13,.075,.95,.53,an)}r.label(0,2.313,-.32,1.51,.421,e.service),r.b(0,1.821,-.209,1.42,.067,.202,on);for(let b=0;b<9;b++){let y=-.552+b*.138;r.c(y,1.93,-.182,.068,.19,.068,b%3===0?Hn:hs),r.c(y,1.65,-.182,.021,.335,.021,Dn)}r.c(-.432,1.267,.244,.315,.1,.315,ui),r.b(-.432,1.362,.244,.443,.138,.181,ui);for(let b of[-.154,.139])r.b(-.432+b,1.426,.244,.104,.18,.23,ui),r.b(-.432+b,1.521,.244,.11,.038,.247,Dn);r.line([-.815,1.378,.244],[-.64,1.378,.244],.046,Dn),r.line([-.799,1.243,.208],[-.799,1.485,.28],.021,Dn);for(let b=0;b<3;b++)d(1.76+b*.243,1.219,.115,b===1?Hn:ui);r.b(0,2.796,-.107,7.59,.116,.676,on)});for(let b of[-1,1])g(s+b*1.865,2.694,9.69,3.48,za);g(s,3.279,12.15,3.42,za),r.b(s,4.327,o,2*Ft.post+.43,.238,.363,ui),r.b(s,4.141,o,3.3,.05,.074,Hn);for(let b of Bh){let{x:y,z:M}=b,v=Math.sign(y-s);r.b(y,.204,M,b.w,.105,b.d,an),r.b(y,2.261,M,.394,4.082,.455,ui),r.b(y-v*.19,2.132,M,.087,3.738,.261,on),r.c(y-v*.233,2.129,M,.085,3.698,.085,Dn),r.b(y-v*.132,f+.312,M,.349,.79,.541,ui),r.b(y,1.06,M-.237,.235,1.447,.032,on);for(let T=0;T<6;T++)r.b(y,.479+.22*T,M-.26,.241,.112,.024,Hn,0,0,0,-.41);r.b(y,3.51,M-.237,.223,.735,.035,Tr);for(let T of[-1,1]){r.b(y+v*.13,.469,M+T*.234,.107,.44,.091,ui),r.c(y-v*.171,f+.108,M+T*.182,.218,.235,.218,an);let _=s+v*.769,E=M+T*.874;r.line([y-v*.171,f+.094,M+T*.182],[_,f+.094,E],.15,Hn,0,!0),r.c(_,f+.17,E,.197,.16,.197,on)}if(r.b(s+v*.69,f+.251,M,.21,.108,2.22,an),v>0){r.b(y,1.585,M-.291,.278,.546,.158,10067608);for(let T of[-1,1])r.c(y,1.58+T*.106,M-.386,.093,.053,.093,T>0?8388518:hs,T>0?et:0,Vn/2);r.c(y+.196,1.098,M,.171,.797,.171,on),r.line([y+.222,1.396,M],[y+.222,4.337,M],.038,_h)}}r.frame(s,f,o,Vn,()=>{Mo(r,12666925,!1,e.plate),r.b(0,.298,0,1.684,.122,4.321,on);for(let b of[-1.471,1.388])r.line([-.98,.342,b],[.98,.342,b],.144,an),r.b(0,.28,b,.51,.122,.39,an);r.line([-.376,.265,1.52],[-.376,.265,-2.248],.079,Dn),r.c(-.376,.29,-1.698,.199,.632,.199,7829622,0,Vn/2);for(let b=-1;b<=1;b++)r.b(.192,.233,b*.48,.683,.045,.107,an)}),r.frame(p.x,0,p.z,Vn/2,()=>{for(let b of[-1.86,0,1.86])for(let y of[-.276,.276])r.b(b,1.281,y,.07,2.247,.078,ui);for(let b=0;b<4;b++){let y=.267+b*.551;r.b(0,y,0,p.d,.088,p.w,an),r.b(0,y,.35,p.d,.062,.018,Hn);for(let M=0;M<4;M++){let v=(M-1.5)*.899;if(b===2||M===3)for(let T=-1;T<2;T++)d(v+T*.252,y+.045,.193,b===1?hs:M%2?ui:Hn);else r.b(v,y+.253,0,.778,.411,.626,9465680,Q),r.b(v,y+.246,.316,.091,.404,.01,11836534),r.b(v-.193,y+.29,.32,.212,.098,.012,Tr)}}});for(let b=0;b<5;b++){let y=.303+b*.281;r.c(m.x,y,m.z,m.w-.027,.262,m.d-.027,_h);for(let M of[-.069,.069])r.c(m.x,y+M,m.z,m.w-.016,.048,m.d-.016,2369065)}r.c(m.x,1.56,m.z,.66,.031,.66,an),r.c(m.x,1.58,m.z,.514,.019,.514,on),r.frame(x.x,0,x.z,Vn/2,()=>{r.c(0,.832,0,.685,1.042,.685,hs);for(let b of[-1,1])r.s(0,.832+b*.519,0,.68,.31,.68,hs),r.c(0,.832+b*.375,0,.697,.049,.697,on),r.b(b*.21,.244,0,.093,.171,.46,an);r.b(0,1.498,0,.701,.075,.466,an),r.c(.107,1.68,0,.281,.519,.281,on,0,0,0,Vn/2);for(let b=0;b<5;b++)r.b(-.24,1.56+b*.067,0,.232,.042,.221,Dn);r.c(0,1.392,.344,.195,.082,.195,Tr,0,Vn/2),r.b(.014,1.408,.391,.014,.085,.011,on,0,0,0,-.55);for(let b=0;b<3;b++)r.ring(.12,.893,.315+b*.037,.539,.561,.41,_h)}),i.add(r.mesh(t))}var Ye=.15,oe=Ct+Ye,Bp=-Math.PI/2,ty=-Bp,cn=2635065,Xs=8950930,Lf=12373709,Op=12831933,Oa=14147020,Ei=1659468,vh=1130040,Xi=10354653,Ba=15771720,ka=16763256,Va=1120800;function kp(i,t,e,n){let r=bn(244),s=new Wt;function o(){i.add(s.mesh(t)),s=new Wt}function a(m,x,g,d,b){s.b(m,x+.061,g,d+.18,.13,.37,cn);for(let y of[-1,1])s.b(m,x-.02,g+y*.083,d,.062,.062,b,et);n(m,x-.08,g,2.6,b,.31)}function l(m,x,g,d,b,y,M=Bp){s.b(m,x,g,.098,b+.1,d+.1,Va),s.label(m+Math.sign(M)*.056,x,g,d,b,e[y],M)}function c(m,x,g,d){for(let[b,y]of[[d,.29*d],[.29*d,d]])s.b(m,x,g,.058,b,y,Xi,et)}for(let[m,x,g,d]of[[X.storeNorth,X.storeSouth,"prescriptions",Xi],[X.north,X.south,"stairs",ka]]){let b=(m+x)/2,y=x-m;for(let M of[-1,1]){let v=b+M*(y/2+.025);s.b(10.07,1.65,v,.4,3.17,.164,cn),s.b(9.85,1.62,v,.053,3.06,.086,Xs),s.b(9.835,1.57,v-M*.049,.062,2.86,.017,d,et);for(let T=0;T<5;T++)s.b(9.807,.39+T*.56,v,.025,.042,.04,Lf)}s.b(10.22,3.195,b,.59,.686,y+.21,cn),s.c(10.25,3.09,b,.438,y-.056,.438,Xs,0,Math.PI/2);for(let M=0;M<4;M++)s.b(9.96,2.786+M*.087,b,.127,.078,y-.08,M===0?Xs:5792612);s.b(9.951,2.724,b,.22,.052,y-.05,Va),s.b(10.21,2.742,b,.063,.042,y-.23,d,et);for(let M of[-1,1])s.b(9.874,2.795,b+M*y*.36,.08,.105,.18,cn);l(9.816,2.952,b,g==="stairs"?1.67:1.87,.334,g),s.b(10.058,.156,b,.21,.023,y-.05,Xs),s.b(10.039,.17,b,.048,.012,y-.22,g==="stairs"?Ba:Ei)}s.b(14.23,.145,11,8.53,.014,3.8,6451052,Q);for(let m of[-1,1])s.b(14.21,.159,11+m*1.46,8.4,.014,.058,8369063),s.b(14.25,3.25,11+m*1.86,8.37,.21,.104,Ei);for(let m of[11.93,16.58])a(m,3.225,11,1.48,Xi);for(let[m,x]of[[10.255,.51],[13.48,1.8],[17.93,1.14]])s.b(m,1.77,9.105,x,3.2,.071,5598567,Q),s.b(m,1.18,9.155,x,.166,.041,Ei),s.b(m,.279,9.16,x,.22,.061,cn);s.b(13.48,1.996,9.18,1.13,1.13,.083,vh),s.b(13.48,1.996,9.232,.82,.247,.044,Xi,et),s.b(13.48,1.996,9.234,.247,.82,.044,Xi,et),s.b(14.25,1.76,12.875,8.46,3.34,.078,10267039,Q);for(let m of[.27,1.22,2.91])s.b(14.25,m,12.815,8.45,.13,.098,m===.27?cn:Ei);s.b(14.02,2,12.79,2.88,.63,.076,cn),s.label(14.02,2,12.74,2.71,.49,e.pharm,Math.PI),o(),s.b(14.14,.148,6.73,8.17,.015,4.69,Op,bo);for(let m of[5.48,8.41])s.b(14,.159,m,7.95,.014,.096,Ei);for(let m of[11.36,15.53])a(m,3.288,6.75,2.02,14352368);s.b(14.25,1.785,4.596,8.37,3.27,.065,10993333,Q),s.b(14.25,2.829,4.65,8.42,.45,.077,Ei),s.label(13.64,2.825,4.698,1.58,.415,e.firstAid),s.b(18.15,1.77,6.73,.09,3.28,4.3,10992569,Q),l(17.819,2.86,6.71,2.12,.476,"prescriptions");let h=[4621452,14846281,13392194,8882346,4228957,6397117];function f(m,x,g,d,b,y){let M=d/b,v=.31,T=h[0];for(let _=0;_<b;_++){if(_%3===0&&(v=.182+r()*.14,T=h[Math.floor(r()*h.length)]),r()<.22)continue;let E=m+(_-(b-1)/2)*M,S=r()>.21?Oa:T;_%9===3?(s.c(E,x+v*.4,g,.134,v*.8,.134,10908231),s.c(E,x+v*.85,g,.132,v*.161,.132,Lf),s.c(E,x+v*.425,g,.137,v*.345,.137,Op)):(s.b(E,x+v/2,g,M*.89,v,.183,S,Q),s.b(E,x+v*.57,g+y*.094,M*.877,v*.28,.012,S===Oa?T:Oa))}}for(let m of Dr){let{kind:x,x:g,z:d,w:b,d:y,h:M}=m;if(x==="rxShelves"||x==="rxIsland"){let v=x==="rxShelves",T=v?5:3;s.b(g,Ye+.117,d,b,.233,y,cn),s.b(g,Ye+M*.5,v?d-.237:d,b,M,.091,Ei);for(let _ of[-1,1])s.b(g+_*(b/2-.032),Ye+M/2,d,.066,M,y,5862512);for(let _=0;_<T;_++){let E=Ye+.248+_*(v?.403:.341);s.b(g,E,d,b,.047,y,13488584);for(let S of v?[1]:[-1,1])s.b(g,E,d+S*y*.5,b,.055,.022,3626582),f(g,E+.028,d+S*(y/2-.144),b-.103,v?30:10,S)}if(s.b(g,Ye+M,d,b+.01,.076,y+.012,Ei),v){s.b(g,Ye+M-.058,d+.256,b,.021,.044,Xi,et);for(let _=-1;_<=1;_++)s.b(g+_*b/4,Ye+M/2,d,.042,M,y,6720647)}else c(g-b*.5-.024,.846,d,.489)}else if(x==="rxDrawers"){s.b(g,Ye+M/2,d,b-.06,M,y,cn);for(let v=0;v<6;v++)for(let T=0;T<6;T++){let _=.454+v*.371,E=d+(T-2.5)*.639;s.b(g-.22,_,E,.061,.345,.607,T===3&&v===2?5399907:10596775),s.b(g-.27,_+.076,E,.054,.048,.224,cn)}}else{s.b(g,Ye+(M-.06)*.5,d,b-.075,M-.06,y-.07,vh,Q);for(let T of[-1,0,1])s.b(g-b*.5+.021,.673,d+T*.77,.04,.773,.714,Ei);s.b(g,Ye+M-.04,d,b,.08,y,14801341,Q),s.b(g-b*.5,Ye+M-.104,d,.03,.035,y-.09,Xi,et),c(g-b*.5-.022,.659,d,.51),s.b(g,1.228,d-.54,.429,.103,.632,Va),s.c(g,1.424,d-.54,.083,.36,.083,cn),s.b(g,1.577,d-.54,.089,.456,.678,Va,0,0,0,-.15),s.b(g-.053,1.577,d-.54,.02,.399,.591,2117714,et,0,0,-.15);for(let T=0;T<4;T++)s.b(g-.099,1.692-T*.066,d-.54,.023,.018,.469-T*.047,10213833,et);let v=jf;s.b(v.x,Ye+v.y-.018,v.z,.498,.032,.63,cn);for(let T of[-1,1])s.b(v.x+T*.24,Ye+v.y+.021,v.z,.027,.062,.64,Ba),s.b(v.x,Ye+v.y+.021,v.z+T*.305,.485,.062,.027,Ba)}}for(let m=0;m<10;m++)s.b(14.79+r()*.7,.17+m*.001,7.02+r()*1.56,.12,.003,.198,Oa,Q,0,r()*3);o();let u=X.end-X.start;s.b(14.12,.149,hn,8.26,.02,X.south-X.north,6648429,Q),s.b(14.17,2.097,X.south+.025,8.3,4.18,.096,9016976,Q),s.b(18.292,5.615,hn,.224,2.828,X.south-X.north,10266017,Q),s.b((X.end+10.38)/2,oe+.468,(X.rail+X.north)/2,X.end-10.38,.987,X.north-X.rail,4419427,Q),s.b((X.end+10.38)/2,oe+.995,(X.rail+X.north)/2,X.end-10.38,.105,.302,cn),s.b((X.end+10.38)/2,oe+1.05,(X.rail+X.north)/2,X.end-10.38,.032,.25,Ba),s.b((X.end+10.38)/2,2.188,X.north+.023,X.end-10.38,4.08,.047,7438971,Q);for(let[m,x]of tc.entries()){let g=x.h+Ye,d=x.x-x.w*.5;s.b(x.x,Ye+x.h*.5,x.z,x.w,x.h,x.d,8094076,Q),s.b(x.x,g-.027,x.z,x.w+.018,.054,x.d,3489604,Q),s.b(d+.019,g+.004,x.z,.046,.014,x.d-.18,14726260),s.b(d-.006,g-.026,x.z,.018,.049,x.d-.18,12554330),s.b(d-.005,g-.151,x.z,.014,.042,x.d-.18,3621953);for(let b of[-1,1]){let y=hn+b*(x.d*.5-.087);s.b(x.x,g+.058,y,x.w+.006,.214,.116,vh),m%4===1&&(s.b(d-.005,g-.104,y-b*.293,.036,.082,.252,cn),s.b(d-.029,g-.104,y-b*.293,.022,.045,.185,ka,et))}}for(let m of[-1,1]){let x=hn+m*((X.south-X.north)/2-.185);for(let g of[X.start+.09,X.start+u*.33,X.start+u*.66,X.end-.064]){let d=Ye+Vo(g);s.c(g,d+.55,x,.051,.943,.051,Xs),s.c(g,d+.156,x,.112,.076,.112,cn)}s.line([X.start,Ye+1.041,x],[X.end,oe+1.041,x],.081,13338433),s.line([X.start,Ye+.586,x],[X.end,oe+.586,x],.035,Xs)}s.b(18.14,oe+.667,hn,.091,1.316,X.south-X.north,Ei),s.b(18.07,oe+1.32,hn,.061,.081,X.south-X.north,Ba),l(18.079,oe+1.976,hn-.05,1.132,.96,"floorTwo"),a(16.58,6.716,15.28,1.72,ka),a(12.33,6.72,15.28,1.24,ka);for(let m of[-1,1]){let x=hn+m*1.68;s.b(10.76,3.66,x,.46,.2,.2,cn),s.b(10.76,3.623,x,.34,.08,.234,ka,et)}for(let m of qh)s.b(m.x,oe-.26,m.z,m.w,.48,m.d,7831160,Q),s.b(m.x,oe-.009,m.z,m.w,.026,m.d,9742755,bo);s.b(14.25,oe+2.767,10.985,8.46,.096,12.03,11186855,Q),s.b(14.25,oe+1.39,4.73,8.46,2.8,1.46,7885381,Ve),s.b(14.25,oe+1.39,17.64,8.46,2.8,.72,7885381,Ve),s.b(18.309,oe+1.39,9.49,.258,2.8,8.06,11450025,Q);for(let[m,x]of[[X.stockNorth,9.72],[12.28,X.south]])s.b(10.39,oe+1.39,(m+x)/2,.159,2.8,x-m,8413528,Ve),s.b(10.489,oe+1.39,(m+x)/2,.051,2.77,x-m,7902347,Q);for(let m of[-1,1]){let x=11+m*1.288;s.b(10.278,oe+1.365,x,.378,2.78,.124,cn),s.b(10.074,oe+1.365,x,.036,2.72,.043,Xi,et),s.b(10.432,oe+1.365,x,.131,2.72,.043,Xi,et)}for(let m of[8.2,13.8,16.6]){s.b(10.525,oe+1.407,m,.038,1.766,1.432,Va);for(let x=0;x<9;x++)s.b(10.56,oe+.687+x*.174,m,.064,.131,1.324,Xs,0,0,0,.214)}l(10.097,oe+2.569,11,2.49,.356,"stockroom"),l(10.494,oe+2.569,11,1.044,.369,"exit",ty),s.b(18.127,oe+.662,9.44,.113,1.303,8.06,Ei),s.b(18.042,oe+1.313,9.47,.064,.083,8.022,Lf),l(18.041,oe+1.991,10.93,2.822,.557,"pharm"),c(17.972,oe+.864,10.93,.652);let p=X.stockNorth+.38;s.b(14.32,oe+1.17,p,7.59,2.34,.69,vh);for(let m=0;m<6;m++){let x=11.206+1.25*m;for(let g=0;g<4;g++){let d=oe+.334+g*.563,b=[7956042,9599326,10656643,5334366][Math.floor(r()*4)];s.b(x,d,p+.144,1.165,.481,.463,b,Q),s.b(x+.119,d,p+.383,.126,.485,.012,13219205),s.b(x-.267,d+.048,p+.386,.282,.149,.015,Oa),s.b(x-.267,d+.076,p+.4,.212,.025,.017,cn),s.b(x,d-.26,p+.275,1.239,.041,.233,Xs)}s.b(x-.615,oe+1.22,p+.37,.062,2.43,.073,cn)}s.label(12.14,oe+2.482,p+.41,1.036,.328,e.supply);for(let m of[12.29,16.16])a(m,oe+2.554,8.21,2.12,14479335),a(m,oe+2.554,11.763,2.12,Xi);o()}var gn=Math.PI,ln=3158326,fi=1251358,us=11320256,_n=13145933,Er=16760177,Ha=9175027,Ar=6305578,fs=14010280,Ga=9976622,Mh=11197183;function Vp(i,t,e,n){let r=bn(122),s=new Wt,o=()=>{i.add(s.mesh(t)),s=new Wt};function a(l,c,h,f,u=1.6){s.b(l,c+.071,h,u+.22,.1,.37,ln);for(let p of[-.086,.086])s.b(l,c,h+p,u,.057,.054,f,et);n(l,c-.055,h,2.3,f,.42)}for(let{x:l,z:c,w:h,d:f,h:u,finish:p}of $s){if(p==="stairwell")continue;let m=p==="concrete"||p==="shop";s.b(l,u/2,c,h,u,f,m?6315613:p==="rear"?7557440:7426122,m?Q:Ve)}for(let l of[-1,1]){if(s.b(18.93*l,.052,-4.5,17.23,.173,53,6315611,Q),l<0)for(let[c,h]of[[-31,-19],[-13.9,Ft.bay]])s.b(-14.25,3.62,(c+h)/2,8.5,.36,h-c,4736837,Q);else for(let[c,h]of[[-31,X.north],[X.south,22]])s.b(14.25,3.62,(c+h)/2,8.5,.36,h-c,4736837,Q);s.b(18.49*l,8.9,-4.5,.18,10,53,6769475,Ve);for(let c of[-16,-9,-2,5,12,17])for(let h of[5.9,9.2,12.5])s.b(18.61*l,h,c,.13,1.82,1.32,fi),s.b(18.69*l,h,c,.05,1.61,1.14,r()<.13?12227427:2502713,sn),s.b(18.76*l,h-.96,c,.52,.12,1.63,ln),s.b(18.74*l,h,c,.055,.056,1.21,ln);o()}for(let{id:l,side:c,z:h,size:f}of ps){let u=l==="garage",p=l==="diner",m=l==="hotel",x=p?Ha:l==="pharm"?10483116:u?Mh:Er,g=m||l==="rialto";for(let d of u?[10]:[10,18.5]){s.b(c*d,3.31,h,.42,.62,f+.28,g?Ar:ln),s.b(c*d,2.984,h,.43,.042,f+.12,x,et);for(let b of[-1,1]){let y=h+b*(f/2+.056);s.b(d*c,1.58,y,.44,2.94,.16,g?_n:us),s.b(d*c,1.64,y-b*.062,.46,2.78,.028,x,et)}d===18.5?(s.label(c*(d+.224),3.31,h,2.67,.49,e[l==="pharm"?"pharm":m?"laurel":p?"diner":l==="auto"?"shop":"theater"],c*gn/2),s.label(c*(d-.224),3.31,h,2.08,.4,e[c>0?"yard":"alley"],-c*gn/2)):s.label(c*10.23,3.29,h,1.21,.42,e.st,c*gn/2),n(d*c,2.9,h,3,x,.35)}if(l==="pharm"){kp(i,t,e,n);continue}if(!(u||m||p)){if(l==="auto"){zp(i,t,e,n);continue}for(let d of[1]){let b=h+d*(f/2-.034);for(let y of[.4,1.26,2.92])s.b(c*14.25,y,b,8.19,.095,.09,_n);for(let y of[11.2,13.3,15.32,17.31]){s.b(c*y,1.65,b,.13,3.19,.14,_n),s.b(c*y,1.86,b-d*.081,.66,1.81,.11,8006952);for(let M of[1.12,2.61])s.b(c*y,M,b-d*.141,.67,.04,.036,_n);for(let M of[-1,1])s.b(c*y+M*.105,1.87,b-d*.149,.07,.96,.026,Er,et,0,0,M*.24)}for(let y of[11.97,14.25,16.53])s.b(c*y,3.26,b-d*.29,.12,.18,.15,ln),s.b(c*y,3.1,b-d*.29,.095,.16,.1,x,et)}s.b(-14.25,.148,h,8.46,.013,2.51,7481377,wt);for(let d of[-1,1])s.b(-14.25,.158,h+d*1.12,8.46,.013,.052,_n);for(let d=0;d<14;d++)for(let b of[-1,1])s.s(-10.51-d*.57,3.18,h+b*1.14,.1,.1,.1,16768674,et);for(let d of[12,16.5])a(c*d,3.23,h+.87,x,1.22);o()}}s.b(-14.25,.144,2,8.47,.012,13.8,13420728,bo),s.b(-14.25,3.41,2,8.39,.08,13.9,6515043);for(let l of[-4.706,8.7]){s.b(-14.25,1.68,l,7.9,3.08,.06,3693657);for(let c of[.29,1.41,3.07])s.b(-14.25,c,l,7.99,.06,.095,c>2?Ha:us,c>2?et:0)}for(let l of[-10.39,-18.1])for(let c of[-2.24,6.19]){s.b(l,1.28,c,.082,2.28,4.78,3564646);let h=l<-14?.05:-.05;for(let f of[.36,1.32,2.39])s.b(l+h,f,c,.06,.046,4.78,us);for(let f=-2;f<=2;f++)s.b(l+h,1.87,c+f*.922,.054,.85,.85,1056547,sn),s.b(l+h,3.01,c+f*.94,.068,.048,.87,Ha,et)}for(let{kind:l,x:c,z:h,w:f,d:u}of ms)if(l==="booth"){for(let p of[-1,1]){s.b(c,.42,h+p*1.17,f,.51,.81,ln),s.b(c,.705,h+p*1.17,f,.16,.82,Ga),s.b(c,1.03,h+p*1.467,f,.73,.22,Ga,0,.085*p),s.b(c,1.4,h+p*1.492,f+.01,.047,.21,fs);for(let m=-3;m<=3;m++)s.b(c+m*.27,1.05,h+p*1.354,.021,.59,.023,7545887,0,.085*p)}s.c(c,.51,h,.135,.72,.135,us),s.b(c,.893,h,f*.85,.089,.97,us),s.b(c,.95,h,f*.84,.027,.95,fs),s.c(c-.38,1.034,h,.143,.16,.143,fs),s.c(c-.38,1.119,h,.117,.009,.117,Ar),s.c(c+.26,1.11,h-.245,.089,.29,.089,Ga),s.c(c,2.96,h,.034,.91,.034,ln),s.s(c,2.555,h,.61,.33,.61,Ga),s.c(c,2.49,h,.53,.1,.53,16770739,et),n(c,2.41,h,1.54,Er,.53)}else if(l==="counter"){s.b(c,.714,h,f-.105,1.14,u-.12,2389624);for(let p of[.276,.38,1.01,1.105])s.b(c,p,h,f-.05,.038,u-.08,us);s.b(c,1.25,h,f,.132,u,fs);for(let p of[-1,1])s.b(c+.17,1.49,h+p*1.27,.33,.36,.34,us);s.b(c+.14,1.58,h,.49,.49,.57,fi),s.b(c+.39,1.68,h,.02,.123,.45,Ha,et)}else if(l==="shelf"){s.b(c,1.33,h,f,2.36,u,ln);for(let p of[.6,1.2,1.8,2.4])s.b(c,p,h+.32,f,.067,.22,us);for(let p=0;p<25;p++){let m=.16+r()*.29;s.c(c-3.14+p*.258,1.23+m*.5,h+.31,.121,m,.121,[Ga,fs,4358777,_n][p%4])}s.label(c,2.13,h+.332,2.8,.49,e.coffee)}for(let l of[-15.93,-12.58])a(l,3.21,2,Ha,2.62);o(),s.b(14.25,.144,-3,8.47,.012,13.75,11707022,bo),s.b(14.25,.159,-3,8.47,.015,2.84,8661540,wt);for(let l of[-1,1]){for(let c of[1.17,1.26])s.b(14.25,.171,-3+l*c,8.46,.012,.047,_n);for(let c=0;c<12;c++)s.b(10.43+c*.69,.173,-3+l*.91,.174,.014,.174,_n,0,0,gn/4)}for(let l of[10.391,18.106])for(let c of[-7.32,1.32]){s.b(l,1.782,c,.082,3.28,4.86,Ar);let h=l<14?.055:-.055;for(let f of[.32,1.19,3.21])s.b(l+h,f,c,.08,.065,4.86,_n);for(let f=-2;f<=2;f++)s.b(l+h,2.17,c+f*.92,.053,1.69,.8,7816753),f%2&&s.b(l+h*2.33,2.19,c+f*.92,.11,.59,.15,Er,et)}for(let{kind:l,x:c,z:h,w:f,d:u}of ms)if(l==="column"){s.b(c,1.75,h,.63,3.28,.63,7760474,Q);for(let p of[.36,3.16])s.b(c,p,h,f,.41,u,Ar);for(let p of[.58,.69,2.95,2.83])s.b(c,p,h,.739,.052,.739,_n);for(let p of[-1,1])s.b(c+p*.316,1.762,h,.035,1.85,.056,Er,et)}else if(l==="desk"){s.b(c,.705,h,f-.15,1.16,u-.096,Ar);for(let p=-2;p<=2;p++)s.b(c+p*.88,.748,h,.747,.72,u-.069,8671287);for(let p of[.255,1.16])s.b(c,p,h,f-.13,.052,u-.028,_n);s.b(c,1.308,h,f,.152,u,11574136,Q),s.s(c-.826,1.43,h-.329,.212,.16,.212,_n),s.b(c+.79,1.63,h,.724,.46,.1,fi,0,-.15),s.b(c+.79,1.45,h,.12,.2,.14,fi);for(let p=0;p<5;p++)s.b(c+r()-.62,1.397+p*.007,h+.153,.34,.007,.25,fs,0,r()*.47)}else if(l==="mail"){s.b(c,1.54,h,f,2.77,u,Ar),s.label(c,2.6,h-.288,3.23,.48,e.reception,gn);for(let p=-6;p<=6;p++)for(let m=0;m<4;m++)s.b(c+p*.39,1.139+m*.31,h-.28,.354,.27,.039,2170652),r()>.47&&s.b(c+p*.39,1.09+m*.31,h-.301,.22,.105,.05,fs,0,0,r()*.2),s.b(c+p*.39,1.265+m*.31,h-.305,.103,.042,.023,_n)}else if(l==="sofa"){s.b(c,.46,h,f,.55,u,2242608),s.b(c,.948,h-.39,f,.74,.32,3165252);for(let p of[-1,1])s.b(c+p*1.63,.76,h,.27,.51,u,3426617);for(let p=-1;p<=1;p++)s.b(c+p,.72,h+.16,.97,.19,.76,4415829);s.c(c,2.397,-9.706,1.225,.13,1.225,_n,0,gn/2),s.c(c,2.397,-9.63,1.064,.033,1.064,fs,0,gn/2);for(let p=0;p<12;p++)s.b(c+.46*Math.sin(p*gn/6),2.397+.46*Math.cos(p*gn/6),-9.603,.036,.09,.02,fi,0,0,-p*gn/6);s.line([c,2.397,-9.59],[c-.29,2.68,-9.59],.04,fi),s.line([c,2.397,-9.59],[c+.18,2.46,-9.59],.05,fi)}else l==="table"&&(s.b(c,.443,h,f-.42,.57,u-.43,Ar),s.b(c,.739,h,f,.132,u,8741195),s.b(c,.826,h,.44,.064,.31,fs,0,.3));for(let l of[-6.65,-2.96,.73]){s.c(14.24,3.227,l,.075,.39,.075,_n);for(let[c,h]of[[3.04,1.54],[2.9,1.19],[2.76,.84]])s.c(14.24,c,l,h,.129,h,16768938,et),s.c(14.24,c-.063,l,h+.04,.039,h+.04,_n);n(14.24,2.653,l,3.19,Er,.64)}o(),s.b(22.99,3.645,-17,9.13,.52,14,6449003,Q),s.b(22.99,4.32,-10.126,9.13,.87,.26,6907753,Q),s.b(22.99,4.759,-10.126,9.23,.078,.29,_n),s.b(18.58,1.27,-23.94,17.67,.52,.13,2576746),s.label(21.33,2.37,-23.843,2.13,1.15,e.p1);for(let l of[12.26,15.75,19.49,23.17,26.71])s.b(l,.15,-21.22,.072,.018,5.51,12691295),l<23&&s.b(l,.151,-12.36,.072,.017,4.52,12691295);for(let l of[12.5,17.7,24.55]){s.b(l,3.234,-17,.63,.34,13.89,7632505,Q);for(let c of[-21.25,-16.88,-12.65])a(l,2.93,c,Mh,2.7)}for(let l of[-20.31,-19.82,-14.54])s.b(18.86,3.011,l,16.52,.127,.14,7946548);for(let{kind:l,x:c,z:h,w:f,d:u,h:p}of ms)if(l==="pillar"){s.b(c,1.82,h,f,3.62,u,8618108,Q),s.b(c,.91,h,f+.044,1.53,u+.044,3158582);for(let m=0;m<4;m++)s.b(c,.42+m*.321,h,f+.058,.128,u+.058,13867828);s.b(c,1.776,h,f+.011,.158,u+.011,3306134);for(let m of[-1,1])s.label(c,2.27,h+m*.482,.718,.42,e.p1,m>0?0:gn)}else if(l==="island"){s.b(c,.355,h,f,.44,u,7698297,Q);for(let m of[-1,1]){s.b(c,1.55,h+m*1.43,2.54,1.95,2.11,3757650);for(let x of[-1,1]){for(let g=-4;g<=4;g++)s.b(c+x*1.29,1.49,h+m*1.43+g*.189,.213,1.36,.052,5862250);s.c(c+x*.72,2.81,h+m*1.43,.19,.58,.19,fi);for(let g=0;g<4;g++)s.c(c+x*.72,2.62+g*.121,h+m*1.43,.332,.054,.332,7440262);s.c(c+x*1.67,1.76,h+m*3.29,.12,3.26,.12,us),s.c(c+x*1.67,3.412,h+m*3.29,.117,.153,.117,16734234,et)}for(let x of[.63,1.19,2.78])s.b(c+1.65*m,x,h,.058,.056,u-.23,ln),s.b(c,x,h+3.3*m,f-.11,.056,.058,ln);for(let x=0;x<29;x++)s.b(c+1.65*m,1.68,h-3.212+x*.23,.034,2.22,.034,ln);for(let x=0;x<15;x++)s.b(c-1.61+x*.23,1.68,h+3.3*m,.036,2.22,.036,ln);s.label(c,1.751,h+3.35*m,1.43,.764,e.live,m>0?0:gn),s.label(c+m*1.716,1.637,h,1.58,.43,e.danger,m*gn/2),n(c,3.164,h+m*1.38,3.82,4635391,.54)}}else if(l==="crate"){s.b(c,p/2+.134,h,f,p,u,7163959,Q);for(let m of[-1,1])s.b(c,.923,h+m*(u/2-.096),f+.031,p,.119,11239767),s.b(c+m*(f/2-.096),.923,h,.137,p,u+.03,10449228),s.b(c,.921+.669*m,h,f+.041,.113,u+.067,9660747),s.line([c+m*(f/2+.03),.25,h-u/2+.1],[c+m*(f/2+.03),1.563,h+u/2-.1],.113,9597526,0,!0),s.label(c,1.027,h+m*(u/2+.022),f*.47,.32,e.electric,m>0?0:gn)}o();for(let l of[-1,1]){s.frame(l*27.5,0,0,-l*gn/2,()=>{let c=l<0?[[-30.5,-17.6],[-14.4,30.5]]:[[-30.5,Yt.top-Yt.half],[Yt.top+Yt.half,30.5]];s.b(0,8.856,-.43,61,11.7,.86,5589061,Ve);for(let[h,f]of c)s.b((h+f)/2,1.456,-.43,f-h,3.1,.86,5589061,Ve),s.b((h+f)/2,.59,.048,f-h,.151,.222,ln);for(let h of[3.83,4.14,10.31,14.61])s.b(0,h,.048,59,.151,.222,ln);for(let h=-5;h<=5;h++){let f=h*4.03;if(h===-4&&l===1)Fp(i,t,e,n);else if(h%2===0&&!(l===-1&&h===-4)){s.b(f,1.719,.04,3.53,3.23,.103,fi),s.b(f,1.698,.105,3.2,2.97,.04,4277575);for(let u=0;u<15;u++)s.b(f,.29+u*.193,.136,3.21,.042,.032,6711653);s.b(f,3.43,.27,3.83,.119,.73,ln)}else if(h%2!==0){for(let u of[-1,1])s.c(f+u*.91,7.26,.116,.108,14.5,.108,ln);s.b(f,1.61,.127,1.39,1.657,.21,4412753),s.label(f,1.72,.24,.857,.441,e.live)}for(let u of[5.46,8.47,11.97]){s.b(f,u,.045,2.49,1.687,.203,fi),s.b(f,u,.155,2.35,1.48,.062,r()<.095?10848355:1713713,sn);for(let p of[-.58,.009,.58])s.b(f+p,u,.199,.077,1.52,.072,ln);s.b(f,u,.201,2.39,.073,.077,ln),s.b(f,u-.841,.156,2.59,.104,.41,7432544,Q)}}for(let h of[-14,-7,1,9,15])s.b(h,3.846,.691,.217,.15,1.49,fi),s.b(h,3.756,1.369,.737,.23,.479,ln),s.b(h,3.616,1.369,.635,.087,.387,l*h>0?Er:Mh,et),n(26.129*l,3.49,l*h,3.81,l*h>0?16753998:Mh,.69)});for(let c of l===1?[-6,6,14]:[-14,-5,7,13])for(let h of[0,.23])for(let f=0;f<9;f++){let u=p=>[l*(18.43+p*1.02),6.73+h-Math.sin(p*gn/9)*1.36,c+p*.246+h];s.line(u(f),u(f+1),.036,fi,0,!0)}for(let c=0;c<68;c++){let h=l*(18.8+r()*8.32),f=r()*35-17.42;s.b(h,.159,f,.124+r()*.19,.016,.119+r()*.19,r()<.28?11707791:3881269,Q,0,r()*gn)}for(let c of[-1,1]){if(l===1&&c===-1)continue;let h=l===1?18:c*19;s.label(l*22.81,2.52,h-c*.024,4.3,.79,e[l===1?"yard":"alley"],c===1?gn:0)}o()}}var Gn=Math.PI,Ie=1448219,we=4276549,Ai=9537657;var Hp=15244081,Df=16774082;function Gp(i=!1){let t=i?1024:2048,e=En(t,t),n=bn(753);i&&e.scale(.5,.5);let r={};function s(a,l,c,h,f,u,p,m,x=!0,g=!1){if(r[a]=[(l+2)/2048,1-(c+f-2)/2048,(h-4)/2048,(f-4)/2048],e.save(),e.translate(l,c),e.fillStyle=m,e.fillRect(0,0,h,f),e.beginPath(),e.rect(0,0,h,f),e.clip(),e.strokeStyle=p,e.shadowColor=p,e.shadowBlur=x?i?8:16:0,e.lineWidth=4,e.strokeRect(10,10,h-20,f-20),e.textAlign="center",e.textBaseline="middle",e.fillStyle=p,g)for(let d=0;d<u.length;d++){e.font="bold 177px sans-serif",e.fillStyle=d===2?"#ffa359":p,e.shadowColor="#ff2800",e.shadowBlur=i?16:32;for(let b=0;b<3;b++)e.fillText(u[d],h/2,(d+.53)*f/u.length,h*.76)}else e.font=(a==="diner"?"italic ":"")+"bold "+Math.round(f*.71)+"px sans-serif",e.fillText(u,h/2,f*.542,h*.92),x&&e.fillText(u,h/2,f*.542,h*.92);e.shadowBlur=0,e.fillStyle="rgba(10,5,10,.36)";for(let d=0;d<h*f/220;d++)e.fillRect(n()*h,n()*f,n()*6,1+n()*4);e.restore()}s("hotel",0,0,208,1024,"HOTEL","#ffecd2","#8c251d",!0,!0),s("diner",220,0,925,220,"NIGHT OWL","#bafff4","#10454b"),s("laurel",220,230,1220,166,"L A U R E L    H O T E L","#ffe2a6","#6f3020"),s("pharm",220,410,1e3,164,"PHARMACY","#bbcbc3","#233231",!1),s("shop",220,580,1030,190,"EAST END AUTO","#d6a077","#382a24",!1),s("danger",220,780,752,165,"KEEP  OUT","#e7d7bd","#7d3225",!1),s("st",0,1040,718,182,"MERCER  ST","#bcdaca","#0f4844",!1),s("electric",0,1240,940,208,"\u26A1  M I L L H A V E N","#b5c4c3","#2c434b",!1),s("plate",0,1460,410,170,"NJ \u2022 973","#332d1b","#c5b781",!1),s("garage",0,1640,1050,190,"P A R K I N G   \u2192","#9cd7ee","#202e43"),s("warning",1080,1060,756,285,"QUARANTINE","#181b19","#e2af53",!1),s("cafe",1080,1370,686,184,"D I N E R","#ffb99b","#7b231c"),s("theater",1080,1570,840,224,"R I A L T O","#f2bd7f","#663026"),s("stop",1510,0,456,456,"STOP","#ebddd1","#99251f",!1),s("yard",1290,465,730,136,"UTILITY   YARD","#e7c486","#283232",!1),s("alley",1290,620,730,136,"SERVICE   ALLEY","#bbd2d9","#192a31",!1),s("coffee",1290,776,730,160,"C O F F E E   \u2022   24 HR","#ffd198","#6e2625"),s("reception",0,1850,890,175,"R E C E P T I O N","#f6cb85","#472a1f",!1),s("exit",905,1850,465,175,"EXIT","#e6ffec","#13645b"),s("p1",1380,1850,310,175,"P1","#e6ecf0","#144664",!1),s("live",1705,1850,327,175,"\u26A1  04","#222123","#dca745",!1),s("power",428,1462,635,161,"\u26A1  ELECTRIC","#fff3cc","#0f3c44",!1),s("dispatch",225,952,673,78,"D I S P A T C H","#ffce71","#352915"),s("stockroom",915,952,735,78,"S T O C K R O O M","#94fbe2","#183c38"),s("unit",748,1040,284,170,"04","#fbca51","#183035",!1),s("prescriptions",1161,0,318,100,"Rx  PICKUP","#cffff1","#10473f",!1),s("firstAid",1161,110,318,100,"FIRST AID","#eaffee","#216053",!1),s("stairs",1660,951,382,78,"STAIRS  /  02","#ffe0a5","#513116",!1),s("floorTwo",1258,245,232,201,"02","#ffcf7c","#233334",!1),s("supply",1778,1370,260,93,"SUPPLY","#dcffeb","#1e453f",!1),s("parts",1860,1060,178,76,"PARTS","#ffe898","#482611",!1),s("bay",1860,1142,178,76,"LIFT 01","#b9ebff","#153653",!1),s("oil",1860,1226,178,76,"OIL","#ecdfa5","#842b20",!1),s("service",977,788,298,119,"SERVICE","#f1d6a2","#73281a",!1);let o=new dn(e.canvas);return o.anisotropy=i?1:4,{map:o,uv:r}}async function Wp(i,t,e,n){let r=bn(72),s=[],o=(m,x,g,d,b,y=.6)=>s.push({x:m,y:x,z:g,size:d,color:b,strength:y}),a=new Wt,l=()=>{i.add(a.mesh(t)),a=new Wt},c=new Wt;c.b(0,-.031,-4,27,.06,85,4540496,gp);let h=c.mesh(t);i.add(h);function f(m,x,g,d){let b=m;for(let y=1;y<=12;y++){let M=y/12,v=[m[0]+M*(x[0]-m[0]),m[1]+M*(x[1]-m[1])-g*M*(1-M)*4,m[2]+M*(x[2]-m[2])];a.line(b,v,d,1381660,0,!0),b=v}}for(let m of[-1,1]){for(let x=-19;x<15;x++)if(a.b(8.46*m,.014,x*2,3.87,.253,1.979,7827818,Q),a.b(6.51*m,.036,x*2,.24,.27,1.988,9736330,Q),x%4===0){a.b(6.15*m,.006,x*2,.43,.02,.79,Ie);for(let g=-4;g<=4;g++)a.b(6.15*m,.022,x*2+g*.08,.42,.016,.034,Ai)}for(let x=0;x<270;x++){let g=(r()**.42*8.5+1)*m,d=r()*54-31,b=Math.abs(g)>6.41?.164:.018;if(x%4===0)a.b(g,b,d,.12+r()*.19,.008,.23,r()>.35?11249306:7297098,Q,0,r()*6);else{let y=.026+r()**4*.19;a.r(g,b,d,y*1.8,y,y*1.25,r()>.4?6710886:3682092,Q,0,r()*6,r())}}for(let x of[-28,-12,10,19])if(!ps.some(g=>g.side===m&&Math.abs(x+.75-g.z)<g.size/2+1.5))for(let g=0;g<6;g++){let d=m*(8.45+r()),b=x+1.55*r(),y=.45+r()*.46;a.r(d,.13+y/2,b,.62,y,.68,2500911,0,.1,r()*4,.12),a.c(d,.19+y,b,.18,.14,.18,1776672)}}for(let[m,x]of[[1,7],[-3,-16],[3,-28]]){a.c(m,.002,x,.95,.022,.95,we),a.ring(m,.012,x,.86,.86,.089,Ie,0,Gn/2);for(let g=-3;g<=3;g++)a.b(m+g*.086,.018,x,.03,.01,.54,Ie)}l(),await n("Raising the storefronts",55);function u(m,x,g,d,b,y,M){let v=g*3.28+4.6;if(m==="theater"){a.b(0,(v+11.18)/2,-4.08,x,v-11.18,8.16,d,Ve);return}let T=m==="hotel"?9732461:7170661,_=y?3.45:0,E=b&&m==="pharm";if(E){let D=Ct+.15+2.8;a.b(0,(v+D)/2,-4.08,x,v-D,8.16,d,Ve)}else M?(a.b(0,(v+4.72)/2,-4.08,x,v-4.72,8.16,d,Ve),m==="shop"&&a.b(0,4.07,-.154,x,1.3,.27,d,Ve)):b?Cp(a,e,v,_,d):a.b(0,(v+_)/2,-4.08,x,v-_,8.16,d,Ve);a.b(0,y?3.59:2,.05,x,y?.84:4.01,.21,we,Q);for(let D of[3.97,4.25,v-.68,v-.24,v])b&&D===4.25||(a.b(0,D,.13,x+.05,.18,.53,T,Q),a.b(0,D-.135,.22,x+.07,.07,.48,Ie));let S=Math.max(2,Math.round(x/2.76)),w=x/S;for(let D=0;D<S;D++){let N=(D+.5)*w-x/2;if(!E&&(!y||Math.abs(N)-w/2>=y/2-.05)){a.b(N-w/2,2,.25,.34,4.08,.58,T,Q),a.b(N,1.74,.175,w-.38,2.84,.094,1053981,sn);for(let H=-1;H<=1;H++)a.b(N+H*(w-.45)/2,1.72,.239,.065,2.91,.08,Ai);if(a.b(N,2.61,.245,w-.41,.1,.08,we),m==="garage"||m==="shop"){a.b(N,1.73,.3,w-.31,2.93,.11,4407878);for(let H=0;H<14;H++)a.b(N,.41+H*.198,.37,w-.34,.047,.044,7630967)}else if(r()>.27)for(let H=0;H<3;H++)a.b(N,.73+.61*H,.31+H*.025,w-.1,.22,.072,H===0?7819834:5849908,Q,0,0,(r()-.5)*.44)}for(let H=0;H<g;H++){if(b&&H===0&&Math.abs(N)<1.3)continue;let V=5.86+H*3.28,j=r()<.09;a.b(N,V,.065,1.68,2.41,.17,Ie),a.b(N,V,.173,1.39,2.12,.065,j?11961688:1054500,j?et:sn);for(let W of[-1,1])a.b(N+.79*W,V,.174,.12,2.27,.19,T,Q),a.b(N,V+W*1.173,.21,1.88,.145,.42,T,Q);if(a.b(N,V+.11,.23,1.51,.079,.102,we),a.b(N,V,.23,.055,2.27,.08,we),r()<.19&&H>0&&!b&&Math.abs(N)>3.3){a.b(N,V-.83,.47,1.02,.59,.69,8617589);for(let W=-2;W<=2;W++)a.b(N,V-.83+W*.084,.821,.89,.027,.015,we)}}D%2===0&&a.b(N,v+.68,-1.5,1.9,1.26,1.5,we)}let R=xs-un,L=Ct+.15;a.b(0,L-.051,R/2,x,.102,R,5263705,Q);for(let D of[-6.89,-3.44,0,3.44,6.89])a.b(D,L+.012,R/2,.052,.029,R,Ai);if(a.b(0,L+.008,R-.057,x,.023,.096,14791793),m==="hotel"||m==="theater"){a.b(0,3.56,1.49,x-.58,.88,2.75,5841956);for(let D of[3.08,3.23,3.95,4.08])a.b(0,D,1.59,x-.44,.058,2.74,16749384,et);a.label(0,3.605,2.88,x*.62,.64,e[m==="hotel"?"laurel":"theater"]);for(let D=0;D<30;D++)a.s((D-14.5)*(x-.64)/30,3.13,2.89,.08,.08,.08,Df,et);if(m==="hotel"){for(let D of[7.7,12.79])a.b(0,D,1.25,.3,.17,2.42,we);a.b(0,10.45,2.27,.48,6.58,1.47,10429718);for(let D of[-1,1])a.label(D*.247,10.45,2.27,1.38,6.39,e.hotel,D*Gn/2),a.b(D*.23,10.45,3,.054,6.45,.054,16738116,et);a.b(0,10.45,3,.092,6.41,.052,16729381,et)}}else{for(let N=0;N<22;N++){let H=(N+.5-11)*x/22,V=N%3===0?10326660:m==="diner"?2114634:3291461;a.b(H,3.534,1.413,x/22,1.115,2.674,V),a.b(H,3.137,2.763,x/22,.316,.147,V)}if(a.b(0,3.67,2.768,x-.41,.793,.105,2106412),b&&m==="pharm")for(let N of[-1,1])a.b(N*5.58,3.66,2.839,.53,.15,.072,7929816,et),a.b(N*5.58,3.66,2.837,.15,.53,.068,7929816,et);if(a.label(0,3.656,2.836,Math.min(x-.6,m==="diner"?5.6:7.9),.706,e[m]),m==="diner"){for(let N of[3.21,4.09])a.b(0,N,2.837,x-.28,.049,.061,5373951,et);a.b(-4.95,7.96,1.53,.28,.95,2.8,Ie);for(let N of[-1,1])a.label(-4.95+N*.15,7.96,1.53,2.75,.83,e.cafe,N*Gn/2)}}a.c(x/2-.46,v/2,.32,.128,v,.128,Ie);for(let D=0;D<5;D++)a.b(x/2-.46,D*3.19+.64,.32,.187,.12,.187,we)}for(let m of[-1,1]){let x=m>0?["shop","garage","hotel","pharm","electric"]:["pharm","theater","diner","shop","garage"],g=[6637378,6448235,8411467,7628901,5457992];for(let d=0;d<5;d++){let b=-32+d*14+(m>0?1:6);a.frame(m*10.35,0,b,-m*Gn/2,()=>u(x[d],14,[6,4,6,4,6][d],g[d],m===-1&&b===2||m===1&&b===11,ps.find(y=>y.side===m&&y.z===b)?.size??0,m===-1&&b>=16)),l()}}Ap(i,t),o(-13.62,6.19,2,3.4,16759648,.56),o(13.62,6.19,11,3.4,7929803,.44),await n("Placing vehicles",64);for(let m of[-1,1]){for(let g=-3;g<=3;g++){let d=g*9,b=m*(39+r()*12),y=12+r()*27;a.b(d,y/2,b,9,y,9,4275776,Ve);for(let M=0;M<Math.floor(y/3.5);M++)for(let v=-1;v<=1;v++){let T=r()<.09;a.b(d+v*2.5,M*3.5+1.5,b-4.52*m,1.53,2.25,.12,T?13080418:Ie,T?et:sn)}a.b(d,y+.8,b,4,1.6,4,we),a.c(d-2,y+2,b,.13,6,.13,Ie)}let x=m<0?-31.2:22.2;a.frame(0,0,x,m<0?0:Gn,()=>{let g=m>0?10.15:10.5;for(let d=-3;d<=3;d++){let b=Math.max(-g,d*3-1.5),y=Math.min(g,d*3+1.5);a.b((b+y)/2,.59,0,y-b-.02,1.18,.65,7762282,Q),a.b((b+y)/2,1.15,0,y-b,.18,.76,12558425),a.c(d*3,1.69,0,.09,3.5,.09,Ie);for(let M=0;M<12;M++)for(let v of[-1,1]){let T=d*3+v*(M*.25-1.5),_=Math.max(0,-g-T*v),E=Math.min(1.5,g-T*v);_<E&&a.line([T+v*_,1.23+_*2.05/1.5,0],[T+v*E,1.23+E*2.05/1.5,0],.018,we,0,!0)}}a.b(0,3.28,0,2*g,.054,.054,we),a.label(0,1.92,.13,3.5,1.1,e.warning);for(let d of[-6,6])a.label(d,.68,.34,2.36,.5,e.danger),a.c(d,3.5,0,.2,.32,.2,16723474,et),o(d,3.5,x,1.9,16720905)})}l();for(let[m,[x,g]]of _s.entries()){let d=Math.sign(x),b=x-d*1.02;a.c(x,3.5,g,.22,7,.22,5062711),a.c(x,.62,g,.38,1.3,.38,we),a.b(x,6.78,g,2.25,.14,.18,4668210);for(let y of[-.9,.05,.87])if(a.c(x+y,6.94,g,.1,.33,.1,Ie),m+2<_s.length){let[M,v]=_s[m+2];f([x+y,7,g],[M+y,7,v],.9+y*.22,.033)}m%2===0&&(f([x,6.5,g],[-x,6.65,g-7],1.28,.038),f([x,6.58,g],[-x,6.71,g-7],1.54,.018)),a.line([x,5.08,g],[b,5.96,g],.079,we),a.b(b,5.97,g,.75,.17,.48,we),a.b(b,5.846,g,.63,.084,.39,m===0||m===5?13627647:Df,et),o(b,5.74,g,4.8,m===0||m===5?9293567:16757583,.74),o(b,5.79,g,1.6,16769442,.99),m%2&&(a.b(x,3.3,g,1.55,.42,.12,we),a.label(x,3.3,g+.063,1.48,.39,e.st),a.b(x,2.26,g,.78,.78,.13,Ie),a.label(x,2.26,g+.067,.75,.75,e.stop)),a.b(x,1.3,g,.25,.31,.25,Hp)}for(let m of[5.6,7.9,10.2])o(7.6,m,-2.56,5,16722702,.4);o(8,3.1,-3,8,16734742,.41),o(-8.7,3.32,2,7,1697528,.44),l();function p(m){a.b(0,.5,0,2.36-.25,.32,5.5,Ie),a.b(0,(1.33+.49)/2,0,2.36,1.33-.49,5.5,m),a.b(0,1.33,2.75-.73,2.36-.12,.132,1.35,m,0,.064),a.b(0,1.33+.41,.06,2.36-.15,.91,1.84,m),a.b(0,1.33+.454,1.03,2.36-.37,.773,.094,2307397,sn,-.34),a.b(0,1.33+.46,1.11,.04,.782,.058,Ie,0,-.34),a.b(0,1.33+.895,.087,2.36+.025,.136,1.95,m),a.b(0,1.33+.865,1.098,2.36-.12,.063,.224,Ie,0,.12);for(let y of[-1,1])a.b(y*1.14,1.071,.02,.068,.094,2.78,Ai),a.b(y*1.191,1.798,-1.25,.041,1.45,.035,we),a.b(y*1.195,2.41,-1.86,.048,.039,1.629,Ai),a.b(y*1.198,1.28,-1.86,.054,.094,1.627,we),a.b(y*.987,1.363,1.385,.079,.061,.42,we);a.b(0,1.33+.44,-.9,2.36-.39,.684,.07,Ie,sn,.19);for(let y of[-1,1]){a.line([y*(2.36/2-.101),1.33+.11,1.22],[y*(2.36/2-.101),1.33+.89,.876],.109,m,0,!0),a.b(y*(2.36/2-.057),1.33+.48,.035,.038,.683,1.61,1319986,sn),a.b(y*(2.36/2-.024),1.33+.48,.033,.08,.772,.082,m),a.b(y*(2.36/2+.01),1.33-.08,.19,.052,.043,.29,Ai),a.b(y*(2.36/2+.053),1.33+.18,.9,.42,.06,.06,Ie),a.b(y*(2.36/2+.22),1.33+.28,.89,.18,.24,.135,we),a.b(y*(2.36/2-.28),1.33-.23,2.75+.05,.4,.29,.088,Ie),a.b(y*(2.36/2-.24),1.33-.24,-2.75-.037,.36,.2,.08,11217174,et),a.b(y*.26,1.33+.16,1.184,.63,.035,.045,Ie,0,0,0,.22),a.c(y*.88,1.33-.22,2.75+.102,.3,.107,.3,Df,et,Gn/2),a.ring(y*.88,1.33-.22,2.75+.166,.36,.36,.25,Ai),a.b(y*.88,1.33-.47,2.75+.075,.26,.09,.056,16748822,et);for(let M of[-1,1]){let v=M*1.8399999999999999,T=(2.36/2-.104)*y,_=.494;a.b(T,_*1.8,v,.51,.24,_*2.37,m),a.c(T,_,v,_*2,.39,_*2,1053721,0,0,0,Gn/2),a.c(T+.201*y,_,v,_*1.21,.026,_*1.21,we,0,0,0,Gn/2),a.ring(T+.22*y,_,v,_*1.22,_*1.22,.44,Ai,0,0,Gn/2);for(let E=0;E<6;E++)a.b(T+.24*y,_+Math.cos(E*Gn/3)*_*.34,v+Math.sin(E*Gn/3)*_*.34,.035,.054,.054,Ie)}}{a.b(0,1.68,-1.85,2.36,1.84,1.76,m),a.b(0,2.58,-1.85,2.36+.04,.09,1.89,Ai);for(let y of[-1,1])a.label(y*(2.36/2+.012),1.87,-1.85,1.69,.385,e.electric,y*Gn/2),a.b(y*.87,1.66,-2.75-.038,.049,1.59,.061,Ai);a.b(0,2.398,.12,1.42,.152,.28,Ie);for(let y=-2;y<=2;y++)a.b(y*.28,2.412,.23,.24,.12,.1,13458199)}a.b(0,1.33-.237,2.75+.04,1.23,.456,.12,Ie);for(let y=-2;y<=2;y++)a.b(0,1.33-.24+y*.077,2.75+.11,1.18,.026,.032,Ai);a.b(0,.47,2.75+.075,2.36+.072,.163,.23,we),a.b(0,.48,-2.75-.06,2.36+.045,.14,.18,we),a.label(0,.47,2.75+.196,.45,.174,e.plate),a.label(0,.68,-2.75-.08,.45,.174,e.plate,Gn);{for(let y of[-.59,.59])a.b(y,.89,2.75+.25,.067,.86,.109,we);a.b(0,1.28,2.75+.249,1.24,.067,.073,we),a.b(0,.66,2.75+.249,1.24,.067,.073,we)}}for(let{x:m,z:x,w:g,kind:d}of ys){if(d==="divider"){a.b(m,.28,x,g,.56,.66,9209726,Q),a.b(m,.66,x,g,.399,.38,8552310,Q);for(let b of[-1,1]){a.b(m,.687,x+b*.197,g,.26,.04,Ie);for(let y=0;y<Math.floor(g/.38);y++)a.b(m-g/2+.21+y*.38,.687,x+b*.226,.169,.287,.021,Hp,0,0,0,.49)}}else if(d==="bin"){a.b(m,.72,x,1.61,1.38,3.24,2510923),a.b(m,1.46,x,1.71,.16,3.37,Ie);for(let b=-3;b<=3;b++)a.b(m,.76,x+b*.46,1.69,1.27,.057,4088920)}else{let b=d==="truck",y=d==="wreck",M=y?4471605:m>23?6255223:m>18?6567479:m>9?5398620:m>0?5466487:6960176;if(a.frame(m,Math.abs(m)>6.4?.14:0,x,b?0:y?-.056:Gn+(Math.abs(m)<6?.065:.016),()=>{b?(p(m>0?14276797:5857362),m>0&&Rp(a,e)):Mo(a,M,y,e.plate)}),b&&m>0)for(let v of[-1,1])o(m+v*.89,2.43,x+.79,1.68,16754232,.67);if(b)for(let v of[-1,1])o(m+.88*v,1.11,x+3.01,3.3,16760675,.77),o(m+.88*v,1.11,x+3.03,1.4,16773044,.95)}l()}return await n("Opening the side streets",68),Vp(i,t,e,o),Sp(i,t,o),{glows:s,floor:h,syncFreight:Up(i,t,o),syncRecord:Np(i,t,o),syncItems:Pp(i,t,e)}}function Xp(i,t,e,n=!1){let r=bn(451),s={value:0},o={value:1},a=[],l=[];function c(p,m,x,g,d,b,y,M){(p===2||p===4?l:a).push([m,x,g,d,b,(y>>16)/255,(y>>8&255)/255,(y&255)/255,M,p,r(),r()])}for(let{x:p,y:m,z:x,size:g,color:d,strength:b}of e)c(0,p,m,x,g,g,d,b),b>.72&&c(0,p,m,x,g*1.4,g*.097,d,b*.5);for(let{x:p,z:m,kind:x}of ys)if(x==="wreck"){for(let g=0;g<(n?48:85);g++){let d=.38+r()*1.42;c(1,p+r()*1.63-.815,1.02,m+1.61+(r()-.5)*1.29,d,d*(1.2+r()),16736263,.88)}for(let g=0;g<(n?18:32);g++)c(2,p+r()-.5,2.02,m+1.62,2+r()*2,3.5+r()*2,2762540,.43);for(let g=0;g<(n?44:88);g++)c(3,p+r()*2-1,1,m+1.65,.024,.11,16757290,.98);c(0,p,2,m+2.49,9,9,16731402,.65),c(0,p,1.55,m+2.49,4,4,16736267,.8)}for(let p=0;p<(n?16:28);p++)c(4,r()*18-9,.39+r()*1.7,r()*55-31,6+r()*8,1+r()*3,10005181,.19);for(let p of[l,a]){let m=new Ma,x=new jn(1,1);m.index=x.index,m.attributes=x.attributes;let g=new Sa(new Float32Array(p.flat()),12,1);m.setAttribute("origin",new Us(g,3,0)),m.setAttribute("size",new Us(g,2,3)),m.setAttribute("tint",new Us(g,4,5)),m.setAttribute("param",new Us(g,3,9)),m.instanceCount=p.length;let d=new ve({transparent:!0,depthWrite:!1,blending:p===a?gr:is,uniforms:{t:s,noiseMap:{value:t}},vertexShader:`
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
      }`}),b=new tn(m,d);b.frustumCulled=!1,b.renderOrder=p===a?4:3,i.add(b)}let h=[];for(let p=0;p<(n?1100:2600);p++){let m=r()*32-16,x=r()*17,g=r()*32-16;h.push(m,x,g,m,x,g)}let f=new ze;f.setAttribute("position",new te(h,3));let u=new dr(f,new ve({transparent:!0,depthWrite:!1,uniforms:{t:s,amount:o},vertexShader:`uniform float t,amount;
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
    }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.7,.82,.96,a);}"}));return u.frustumCulled=!1,u.renderOrder=7,i.add(u),{clock:s,rain:u,rainOn:o}}var Sh=class{constructor(t,e,n){$(this,"renderer");$(this,"world",new fr);$(this,"camera",new Qe(63,1,.045,150));$(this,"mirrorCam",new Qe);$(this,"target",new oi(512,288,{depthBuffer:!0}));$(this,"material");$(this,"street");$(this,"fx");$(this,"quality",1);$(this,"w",1);$(this,"h",1);$(this,"compact");this.compact=n,this.quality=n?0:1,this.renderer=new th({canvas:t,context:e,antialias:!n,alpha:!1}),this.renderer.autoClear=!1,this.renderer.debug.onShaderError=()=>{bi.fail("Graphics setup failed","The browser couldn\u2019t draw the scene. Retry with low graphics or open the private link in Safari.")},this.resize()}async prepare(){await Ii("Painting street signs",26);let t=Gp(this.compact);await Ii("Creating road textures",37);let e=xp(this.compact?256:512);this.material=bp(t.map,e,this.target.texture),this.world.add(yp(e)),await Ii("Building Mercer Street",47),this.street=await Wp(this.world,this.material,t.uv,Ii),await Ii("Adding weather",71),this.fx=Xp(this.world,e,this.street.glows,this.compact),this.resize()}resize(){let t=this.w=Math.max(1,window.innerWidth),e=this.h=Math.max(1,window.innerHeight),n=Math.min((this.compact?[.86,1,1.35]:[.65,1,1.5])[this.quality],devicePixelRatio,this.compact?[860,1120,1360][this.quality]/Math.max(t,e):[480,900,1260][this.quality]/e,2300/t);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(Math.round(t*n),Math.round(e*n),!1),this.quality>0&&this.target.setSize(Math.max(1,Math.round(t*n*.46)),Math.max(1,Math.round(e*n*.46)))}view(t,e,n,r,s,o,a){let l=this.camera;l.position.set(t,e,n),l.rotation.set(s,-r,o,"YXZ"),l.fov!==a&&(l.fov=a,l.updateProjectionMatrix())}draw(t,e){let{renderer:n,camera:r,mirrorCam:s,material:o}=this;this.fx.clock.value=o.uniforms.t.value=t;let a=r.position.y<-.36;this.fx.rain.visible=e&&!a,o.uniforms.wet.value=+e,o.uniforms.reflectOn.value=+(this.quality>0&&!a),this.quality>0&&!a&&(s.copy(r),s.position.y=-r.position.y,s.rotation.x=-r.rotation.x,s.rotation.z=-r.rotation.z,this.street.floor.visible=!1,o.uniforms.mirror.value=null,this.fx.rain.visible=!1,n.setRenderTarget(this.target),n.clear(),n.render(this.world,s),this.street.floor.visible=!0,this.fx.rain.visible=e,o.uniforms.mirror.value=this.target.texture,n.setRenderTarget(null)),n.clear(),n.render(this.world,r)}};var wh=class{constructor(){$(this,"ctx");$(this,"master");$(this,"bed");$(this,"drops");$(this,"buffer");$(this,"muted",!1);$(this,"volume",.65)}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.state!=="closed"&&this.ctx.resume().catch(()=>{});return}try{let t=this.ctx=new AudioContext,e=t.createDynamicsCompressor();e.threshold.value=-12,e.ratio.value=5,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(e).connect(t.destination),this.bed=t.createGain(),this.bed.gain.value=0,this.bed.connect(this.master);let n=this.buffer=t.createBuffer(1,t.sampleRate*3,t.sampleRate),r=n.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1;for(let s of[49,49.26,73.42,98.12,146.83]){let o=t.createOscillator(),a=t.createGain();o.frequency.value=s,a.gain.value=s>90?.013:.036,o.connect(a).connect(this.bed),o.start()}for(let s of[310,2800]){let o=t.createBufferSource(),a=t.createBiquadFilter(),l=t.createGain();o.buffer=n,o.loop=!0,a.type="bandpass",a.frequency.value=s,a.Q.value=.43,l.gain.value=s>1e3?.048:.11,s>1e3&&(this.drops=l),o.connect(a).connect(l).connect(this.bed),o.start()}}catch{this.ctx=void 0}}levels(t,e,n=!1){if(!this.ctx||!this.master||!this.bed||!this.drops)return;let r=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.volume,r,.03),this.bed.gain.setTargetAtTime(t?1:0,r,.13),this.drops.gain.setTargetAtTime(e?n?.011:.048:0,r,.17)}note(t,e,n,r,s="sine",o=0,a=0){let l=this.ctx;if(!l||!this.master||this.muted)return;let c=l.currentTime+o,h=l.createGain(),f=l.createStereoPanner();if(f.pan.value=Math.max(-1,Math.min(1,a)),h.connect(f).connect(this.master),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(r,c+.008),h.gain.exponentialRampToValueAtTime(1e-4,c+n),s==="noise"){let u=l.createBufferSource(),p=l.createBiquadFilter();u.buffer=this.buffer,p.type="bandpass",p.frequency.setValueAtTime(t,c),p.frequency.exponentialRampToValueAtTime(e,c+n),u.connect(p).connect(h),u.start(c,Math.random()),u.stop(c+n+.01)}else{let u=l.createOscillator();u.type=s,u.frequency.setValueAtTime(t,c),u.frequency.exponentialRampToValueAtTime(e,c+n),u.connect(h),u.start(c),u.stop(c+n+.01)}}click(){this.note(810,490,.068,.064,"triangle")}play(t,e){let n=e.p,r=t.x-n.x,s=t.z-n.z,o=Math.hypot(r,s),a=(r*Math.cos(n.yaw)+s*Math.sin(n.yaw))/(o+.01);switch(t.kind){case"swing":this.note(350,1840,.2,.21,"noise",.018,-.19),this.note(620,145,.17,.24,"noise",.064,.15);break;case"strike":case"finish":this.note(158,37,.21,.57,"sine",0,a),this.note(1500,185,.145,.59,"noise",0,a),this.note(454,122,.122,.25,"triangle",.014,a),t.kind==="finish"&&this.note(240,44,.37,.17,"triangle",.024,a);break;case"rung":this.note(317,173,.119,.14,"triangle"),this.note(1385,511,.081,.115,"noise");break;case"key":for(let l=0;l<3;l++)this.note(520*2**(l/3),530*2**(l/3),.26,.136,"sine",l*.075);break;case"motor":this.note(110,46,.59,.28,"triangle"),this.note(840,145,.55,.21,"noise"),this.note(46,72,2.12,.29,"triangle",.53),this.note(190,92,2.18,.12,"noise",.52),this.note(95,43,.31,.24,"sine",2.61);break;case"unlock":this.note(147,61,.3,.32,"triangle"),this.note(360,2110,.5,.235,"noise"),this.note(650,1200,.23,.145,"sine",.32);break;case"climb":this.note(840,212,.21,.18,"noise",0,-.24),this.note(590,78,.21,.24,"noise",.087,.31);break;case"scramble":this.note(119,71,.47,.13,"sawtooth",0,a),this.note(360,114,.38,.2,"noise",.06,a);break;case"land":this.note(137,42,.19,.21),this.note(993,198,.15,.23,"noise"),(e.standing()?.host.kind==="car"||e.standing()?.host.kind==="truck")&&this.note(214,129,.31,.09,"triangle");break;case"shot":this.note(182,37,.25,.4),this.note(2160,140,.21,.54,"noise"),this.note(1180,112,.144,.13,"triangle"),this.note(610,62,.46,.12,"noise",.077,-.42);break;case"hit":case"kill":this.note(520,66,.18,.45,"noise",.02,a),this.note(1720,1040,.1,.075,"triangle",.021),t.kind==="kill"&&this.note(360,56,.41,.19,"triangle",.02);break;case"hurt":this.note(220,35,.54,.41,"triangle"),this.note(1320,120,.42,.49,"noise",0,a);break;case"growl":{let l=.29/(1+o*.055);this.note(253,56,.85,l*2.6,"noise",0,a),this.note(91+Math.random()*46,44,.74,l*.41,"sawtooth",.02,a),this.note(288,59,.61,l*.67,"triangle",.07,a);break}case"step":this.note(150,44,.16,.14),this.note(1270,108,.22,.23,"noise");break;case"wave":this.note(147,130,1.05,.107,"sawtooth"),this.note(138,122,1.06,.13,"triangle",.018);break;case"reload":this.note(1980,170,.27,.25,"noise"),this.note(134,834,1.3,.091,"triangle");break;case"ready":this.note(2080,620,.14,.29,"noise"),this.note(960,975,.21,.084);break;case"clear":for(let[l,c]of[196,293.66,392,466.16].entries())this.note(c,c,1.1,.13,"triangle",l*.13);break}}};var ti=i=>document.getElementById(i),Th=class{constructor(t,e){$(this,"keys",new Set);$(this,"clicks",new Set);$(this,"touch",Go);$(this,"stickX",0);$(this,"stickY",0);$(this,"jump",!1);$(this,"reload",!1);$(this,"single",!1);$(this,"melee",!1);$(this,"duck",!1);$(this,"aim",!1);$(this,"locked",!1);$(this,"firstMotion",!1);$(this,"hooks");$(this,"canvas");this.canvas=t,this.hooks=e,document.body.classList.toggle("touch",this.touch);let{active:n,pause:r,summon:s}=e;document.addEventListener("contextmenu",b=>{n()&&b.preventDefault()}),window.addEventListener("blur",()=>{n()&&r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&n()&&r()}),document.addEventListener("pointerlockchange",()=>{let b=this.locked;this.locked=document.pointerLockElement===t,this.firstMotion=this.locked,this.locked&&!n()&&document.exitPointerLock(),b&&!this.locked&&n()&&r()}),window.addEventListener("keydown",b=>{!n()||b.ctrlKey||b.altKey||b.metaKey||(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(b.code)&&b.preventDefault(),this.keys.add(b.code),!b.repeat&&((b.code==="Escape"||b.code==="KeyP")&&r(),b.code==="KeyF"&&s(),b.code==="Space"&&(this.jump=!0),b.code==="KeyR"&&(this.reload=!0),b.code==="KeyX"&&(this.single=!0),(b.code==="KeyV"||b.code==="KeyE")&&(this.melee=!0)))}),window.addEventListener("keyup",b=>this.keys.delete(b.code)),document.addEventListener("mousemove",b=>{!n()||!this.locked||!b.movementX&&!b.movementY||this.firstMotion&&(this.firstMotion=!1,Math.hypot(b.movementX,b.movementY)>48)||this.look(b.movementX,b.movementY)});let o=new Map;function a(b,y){o.set(b.pointerId,{x:b.clientX,y:b.clientY,start:performance.now(),moved:0}),y.setPointerCapture(b.pointerId)}let l=b=>{if(!n()||this.locked)return;let y=o.get(b.pointerId);if(!y)return;let M=b.clientX-y.x,v=b.clientY-y.y;y.moved+=Math.hypot(M,v),y.x=b.clientX,y.y=b.clientY,this.look(M,v,b.pointerType!=="mouse")};t.addEventListener("pointerdown",b=>{n()&&(b.preventDefault(),b.pointerType==="mouse"&&(b.button===2&&this.clicks.add(2),b.button===1&&(this.melee=!0,this.clicks.add(1)),b.button===0&&this.locked&&(this.clicks.add(0),this.single=!0)),this.locked||a(b,t))}),t.addEventListener("pointermove",l),t.addEventListener("pointerup",b=>{let y=o.get(b.pointerId);n()&&!this.locked&&b.button===0&&y&&y.moved<6&&performance.now()-y.start<500&&(this.single=!0)}),document.addEventListener("mousedown",b=>{this.locked&&n()&&(this.clicks.add(b.button),b.button===0&&(this.single=!0),b.button===1&&(this.melee=!0))}),document.addEventListener("mouseup",b=>this.clicks.delete(b.button));let c=ti("stick"),h=c.querySelector("i"),f=-1,u=-1,p=-1,m=b=>{if(b.pointerId!==f||!n())return;let y=c.getBoundingClientRect(),M=y.width*.38,v=(b.clientX-y.x-y.width*.5)/M,T=(b.clientY-y.y-y.height*.5)/M,_=Math.max(1,Math.hypot(v,T));this.stickX=v/_,this.stickY=T/_,h.style.transform="translate("+this.stickX*M+"px,"+this.stickY*M+"px)"};c.onpointerdown=b=>{n()&&(f=b.pointerId,a(b,c),m(b))},c.onpointermove=m;let x=ti("fire");x.onpointerdown=b=>{n()&&(u=b.pointerId,a(b,x),this.clicks.add(5),this.single=!0)},x.onpointermove=l;let g=ti("meleeBtn");g.onpointerdown=b=>{n()&&(p=b.pointerId,a(b,g),this.melee=!0,this.clicks.add(6))},g.onpointermove=l;let d=b=>{b.pointerId===p&&(this.clicks.delete(6),p=-1),o.delete(b.pointerId),b.pointerType==="mouse"&&this.clicks.delete(b.button),b.pointerId===f&&(this.stickX=this.stickY=0,h.style.transform="",f=-1),b.pointerId===u&&(this.clicks.delete(5),u=-1)};g.addEventListener("lostpointercapture",d),window.addEventListener("pointercancel",d),window.addEventListener("pointerup",d),ti("jumpBtn").onpointerdown=()=>{this.jump=!0,this.duck=!1,ti("duckBtn").classList.remove("active")},ti("reloadBtn").onpointerdown=()=>this.reload=!0,ti("aimBtn").onpointerdown=()=>ti("aimBtn").classList.toggle("active",this.aim=!this.aim),ti("duckBtn").onpointerdown=()=>ti("duckBtn").classList.toggle("active",this.duck=!this.duck)}look(t,e,n=!1){let r=this.hooks.game().p,s=(n?2.7/Math.max(innerHeight,390):.0023)*this.hooks.sens()*(1-r.aim*.46);r.yaw+=t*s,r.pitch=We(r.pitch-e*s,-1.38,1.38)}capture(){if(!(this.touch||this.locked||!this.canvas.requestPointerLock))try{this.canvas.requestPointerLock()?.catch(()=>{})}catch{}}release(){document.pointerLockElement&&document.exitPointerLock(),this.keys.clear(),this.clicks.clear(),this.stickX=this.stickY=0,this.melee=this.jump=this.reload=this.single=this.aim=this.duck=!1,ti("duckBtn").classList.remove("active"),ti("aimBtn").classList.remove("active"),ti("stick").querySelector("i").style.transform=""}read(t){let e=r=>+this.keys.has(r),n=_0();return n.forward=e("KeyW")-e("KeyS")-this.stickY,n.side=e("KeyD")-e("KeyA")+this.stickX,n.sprint=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||Math.hypot(this.stickX,this.stickY)>.88,n.jump=this.jump,n.reload=this.reload,n.duck=this.duck||this.keys.has("KeyC"),n.aim=this.aim||this.clicks.has(2)||this.keys.has("KeyZ"),n.melee=this.melee||this.keys.has("KeyV")||this.keys.has("KeyE")||this.clicks.has(1)||this.clicks.has(6),n.fire=this.single||this.clicks.has(0)||this.clicks.has(5)||this.keys.has("KeyX"),this.melee=this.jump=this.reload=this.single=!1,this.look((e("ArrowRight")-e("ArrowLeft"))*t*990,(e("ArrowDown")-e("ArrowUp"))*t*640),n}};var Eh=class{constructor(t){$(this,"geometry",new ze);$(this,"lines");$(this,"points",new wn(new Float32Array(384),3).setUsage(Ju));$(this,"ttl",0);this.geometry.setAttribute("position",this.points),this.lines=new dr(this.geometry,new ao({transparent:!0,depthWrite:!1,blending:gr})),this.lines.visible=!1,this.lines.frustumCulled=!1,this.lines.renderOrder=9,t.add(this.lines)}fire(t,e,n){e.updateMatrixWorld();let r=new F((1-n)*.1,-.142,-.95).applyMatrix4(e.matrixWorld),s=new F(t.x,t.y,t.z);this.lines.material.color.set(t.kind==="kill"?16759907:6747391);let o=0,a=c=>this.points.setXYZ(o++,c.x,c.y,c.z),l=c=>(Math.random()-.5)*c;for(let c=0;c<2;c++){let h=r;for(let f=1;f<=13;f++){let u=r.clone().lerp(s,f/13);f!==13&&u.add(new F(l(.09),l(.09),l(.09))),a(h),a(u),h=u}}for(let c=0;c<22;c++)a(s),a(s.clone().add(new F(l(.7),l(.65),l(.65))));this.points.needsUpdate=!0,this.ttl=.099}update(t){this.ttl-=t,this.lines.visible=this.ttl>0,this.lines.material.opacity=this.ttl*10,this.ttl>.05?this.geometry.setDrawRange(0,96):this.geometry.setDrawRange(52,44)}};var Et=i=>document.getElementById(i),Le=i=>document.querySelector(i),xn=(i,t)=>{Et(i).textContent!==t&&(Et(i).textContent=t)},wo=i=>String(i).padStart(2,"0"),Uf=(i,t,e)=>{Et(i).title=e,Et(i).setAttribute("aria-label",e),Le("#"+i+" use").setAttribute("href","#"+t)},Ah=Le("#view");async function ey(){let i=new wh,t=new Ka(Le("#song"),i);await Ii("Starting the 3D view",14),Ah.addEventListener("webglcontextlost",B=>{B.preventDefault();let G=document.querySelector("dialog[open]");G&&G.close(),document.exitPointerLock?.(),t?.stop(),bi.fail("Graphics interrupted","The browser stopped the 3D view. Restart with low graphics to reduce memory use.")});let e=Ah.getContext("webgl2",{alpha:!1,antialias:!tr,powerPreference:tr?"default":"high-performance"});if(!e){bi.fail("WebGL 2 unavailable","This view can\u2019t start 3D graphics. Open the private link directly in Safari or try a desktop browser with hardware acceleration.");return}_p(Le("#title"),tr);let n=new Sh(Ah,e,tr);await n.prepare(),await Ii("Preparing the infected",78);let r=new ch(n.world,n.material),s=new lh(n.material),o=new Eh(n.world),a=new Hr(!0);for(let[B,G]of[[.08,11.05],[-1.83,3],[1,-2],[-4.5,-4],[2.4,-9]]){let ut=a.add(B,G);ut.yaw=Math.atan2(-.7-B,14.6-G),ut.walk=2*ut.id}let l=new Hr,c="home",h=()=>c==="play",f=0,u=0,p=0,m=0,x=0,g=0,d=!0,b=Le("#dialog"),y=Le("#blockMap"),M=-1;function v(){return Zt(l.p)||![0,3,7].includes(Ri(l.p))}let T={quality:tr?0:1,sens:100,vol:65,music:62,rain:!0,bob:!0,meter:!1,muted:!1},_={...T},E=Go?"DeadCurrent:touch:1":"DeadCurrent:settings:1";try{Object.assign(_,JSON.parse(localStorage.getItem(E)||"{}"))}catch{}$h&&(_.quality=0,_.rain=!1);let S=new Th(Ah,{active:h,game:()=>l,pause:()=>N(),summon:()=>H(),sens:()=>_.sens/100});function w(){_.quality=Number.isFinite(_.quality)?We(Math.round(_.quality),0,2):T.quality,n.quality!==_.quality&&(n.quality=_.quality,n.resize()),i.muted=_.muted,i.volume=_.vol/100,t.mix(_.music/100),i.levels(h(),_.rain,v());let B=_.vol===0||_.muted;Uf("mute",B?"muted":"speaker",B?"Enable sound":"Mute sound");for(let G of["quality","sens","vol","music"])Le("#"+G).value=String(_[G]);for(let G of["rain","bob","meter"])Le("#"+G).checked=_[G];Et("fps").hidden=!_.meter;try{localStorage.setItem(E,JSON.stringify(_))}catch{}d=!0}for(let B of["quality","sens","vol","music"]){let G=Le("#"+B);G.oninput=()=>{_[B]=Number(G.value),B==="vol"&&(_.muted=!1),w()},B==="vol"&&(G.onchange=()=>{i.start(),w(),i.click()})}for(let B of["rain","bob","meter"]){let G=Le("#"+B);G.onchange=()=>{_[B]=G.checked,w()}}Et("defaults").onclick=()=>{Object.assign(_,T),w()},Et("mute").onclick=()=>{i.start(),_.vol?_.muted=!_.muted:(_.vol=65,_.muted=!1),w(),i.click()},Et("fullscreen").hidden=!document.fullscreenEnabled,Et("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Et("fullscreen").hidden=!0}},document.addEventListener("fullscreenchange",()=>{let B=!!document.fullscreenElement;Uf("fullscreen",B?"shrink":"expand",B?"Exit full screen":"Full screen")});for(let B of document.querySelectorAll("[data-panel]"))B.onclick=()=>{Et("options").hidden=B.dataset.panel!=="options",Et("controls").hidden=B.dataset.panel!=="controls",b.showModal(),b.scrollTop=0};b.onclick=B=>{if(B.target===b){let G=b.getBoundingClientRect();(B.clientX<G.left||B.clientX>G.right||B.clientY<G.top||B.clientY>G.bottom)&&b.close()}},Et("closeDialog").onclick=()=>b.close(),document.addEventListener("click",B=>{B.target.closest("button")&&!h()&&(i.start(),i.levels(!1,_.rain),i.click())});function R(){let B=c==="home",G=h();if(Et("home").hidden=!B,Et("intermission").hidden=B||G,Et("overlay").hidden=G,Et("hud").hidden=!G,Et("pauseBtn").hidden=!G,Et("mapBtn").hidden=!G,Et("summon").hidden=l.mode!=="field",Et("damage").style.opacity="0",G||S.release(),!G&&!B){let ut=l.mode==="field",Dt=l.state==="won",It=l.state==="lost";xn("runName",ut?"Field Test":"The Blackout"),xn("endTitle",Dt?"Survived":It?"Overrun":"Paused"),xn("results",(ut?"":"Wave "+wo(l.wave)+"  /  ")+l.kills+" down  /  "+Math.floor(l.time/60)+":"+wo(Math.floor(l.time%60))),Le("#continue span").textContent=Dt?"Go endless":It?"Try again":"Resume",Et("again").hidden=It,Le("#again span").textContent=ut?"Reset test":"Restart run"}(B||c==="end")&&t.stop(),t.setActive(G),i.levels(G,_.rain,v()),f=performance.now(),u=0,d=!0,document.activeElement?.blur()}function L(B=!1){t.stop(),l=new Hr(B),o.ttl=0,D()}function D(){c="play",i.start(),R(),i.click(),S.capture()}function N(){h()&&(c="paused",R())}function H(){h()&&l.mode==="field"&&l.summon()}let V=!1;function j(){y.open&&(y.close(),V&&c==="paused"&&!document.hidden&&D())}function W(){if(b.open||y.open||!Et("boot").hidden)return;V=h(),V&&N();let B=c==="home"?0:Zt(l.p)?l.p.x<10?-1:6:Ri(l.p),G=l.mode==="field"&&c==="paused",ut=G?Ut=>{l.relocate(Ut)&&(V=!0,o.ttl=0,j())}:void 0,Dt=Le("#floorPlan"),It=c==="home"?vn[0]:l.p,I=c==="home"?"search":l.task;w0(Dt,It,B,ut,I,c!=="home"&&l.freight.linked),Et("routeCaption").hidden=I==="search"||Zt(It),Le("#routeCaption b").textContent=I==="open"?"Truck 04 open":"Truck 04 \xB7 rear",Dt.style.cursor=G?"pointer":"default";let ae=Et("destinations");ae.replaceChildren(),vn.forEach(({name:Ut,color:vt},yt)=>{let ne=document.createElement(G?"button":"div"),bt=document.createElement("b");bt.textContent=String(yt+1),bt.style.backgroundColor=vt,ne.classList.toggle("here",yt===B),ne.append(bt,document.createTextNode(Ut)),ut&&(ne.setAttribute("aria-label","Travel to "+Ut),ne.onclick=()=>ut(yt)),ae.append(ne)}),xn("where",c==="home"?"Start on Mercer Street":ec(l.p)??vn[B].name),Et("drills").hidden=!G,Et("liftTest").onclick=()=>{!G||!l.relocate(4)||(Object.assign(l.p,{x:-23.45,z:16,yaw:-Math.PI/2,pitch:.09}),V=!0,o.ttl=0,j())},Et("truckTest").hidden=I!=="carrying",Et("truckTest").onclick=()=>{!G||!l.truckTest()||(V=!0,o.ttl=0,j())},Et("mapHelp").hidden=G,Et("practice").onclick=()=>{!G||!l.practice()||(V=!0,o.ttl=0,j())},xn("mapHelp",G?"Choose a location to travel and reset targets.":c==="home"?"Use Field Test to jump between locations.":"The orange arrow shows your position and heading."),Le("#mapReturn span").textContent=V?"Resume":"Back",y.showModal(),y.scrollTop=0}Et("mapReturn").onclick=j,y.oncancel=B=>{B.preventDefault(),j()},Et("mapBtn").onclick=Et("mapLink").onclick=W,window.addEventListener("keydown",B=>{B.code!=="KeyM"||B.repeat||B.metaKey||B.altKey||B.ctrlKey||(B.preventDefault(),y.open?j():W())}),Et("pauseBtn").onclick=N,Et("start").onclick=()=>L(),Et("field").onclick=()=>L(!0),Et("summon").onclick=H;let ot=Et("freight");function ft(){!h()||!l.useFreight()||(ot.blur(),ot.hidden=!0)}ot.onclick=ft,window.addEventListener("keydown",B=>{B.code==="KeyG"&&!B.repeat&&!B.metaKey&&!B.ctrlKey&&!B.altKey&&ft()});let xt=Et("jukebox");function Ht(){!h()||!Hh(l.p)||(i.click(),t.toggle(),xt.blur())}xt.onclick=Ht,window.addEventListener("keydown",B=>{B.code==="KeyJ"&&!B.repeat&&!B.metaKey&&!B.ctrlKey&&!B.altKey&&Ht()}),Et("again").onclick=()=>L(l.mode==="field"),Et("continue").onclick=()=>{if(l.state==="lost")return L();l.state==="won"&&(l.endless=!0,l.nextWave()),D()},Et("mainMenu").onclick=()=>{c="home",o.ttl=0,R()};let Vt=Le("#direction").getContext("2d"),ue="";function se(){let B=l,G=B.p,ut=B.mode==="field";xn("wave",ut?"Field test":"Wave "+wo(B.wave)),xn("left",B.remaining+" infected");let Dt=Zt(G)?6:Ri(G);Dt!==M&&(M=Dt,i.levels(!0,_.rain,v())),xn("area",ec(G)??vn[M].name),xn("capacity","/ "+B.capacity),Et("job").hidden=B.task==="search";let It=B.task==="carrying"?"Key \xB7 Truck 04 rear":"Truck 04 open";Le("#job span").textContent!==It&&(Le("#job span").textContent=It),Et("job").classList.toggle("done",B.task==="open");let I=B.climbTarget(),ae=B.standing(),Ut=Et("actionCue"),vt="",yt=S.touch?"Tap":"Space";G.climb?.ride?vt=G.climb.ride.up?"Going up":"Going down":G.climb?vt="Climbing":I?.ride?vt=(S.touch?"Ladder":yt+" / Ladder")+(I.ride.up?" up":" down"):I?vt=(S.touch?"\u2191":"Space")+"  /  Climb "+I.surface.label:Uh(G)?vt="Auditorium locked":B.freight.hint(G)?vt=B.freight.hint(G):B.notice>0?vt=B.objective:B.atTruck&&B.task==="search"?vt="Locked \xB7 Dispatch key required":B.task==="search"&&G.y>=Ct&&Pi(G)?.side===-1?vt="Collect the key":ut&&ae&&!ec(G)&&(vt=ae.label),Ut.hidden=!vt||!!G.reload||!!G.swing,vt&&Le("#actionCue span").textContent!==vt&&(Le("#actionCue span").textContent=vt);let ne=I?.ride?I.ride.up?"Ladder up":"Ladder down":I?"Climb":"Jump";ue!==ne&&(ue=ne,Uf("jumpBtn",I?.ride?"ladder":I?"climb":"jump",ne),Et("jumpBtn").classList.toggle("available",!!I),Et("jumpBtn").classList.toggle("down",I?.ride?.up===!1));let bt=Uh(G)||Ja(G)||B.freight.hint(G)?"serviceKey":I?.ride||G.climb?.ride?"ladder":I||G.climb||!B.notice&&!B.atTruck&&!Pi(G)?"climb":"serviceKey",Xt=Le("#actionCue use");Xt.getAttribute("href")!=="#"+bt&&Xt.setAttribute("href","#"+bt),Et("meleeBtn").classList.toggle("striking",G.swing>.15),Et("meleeBtn").classList.toggle("contact",G.impact>0),xn("hp",String(G.hp)),xn("charge",wo(G.charge)),Le("#health div").style.width=G.hp+"%",Le("#health div").style.background=G.hp<=40?"var(--ember)":"var(--paper)",Et("charge").style.color=G.charge<6?"var(--ember)":"var(--paper)",Et("damage").style.opacity=String(Math.max(G.hurt*1.74,G.hp<=20?.28:0)),Et("reticle").style.opacity=String(1-G.aim),Et("reticle").style.transform="translate(-50%,-50%) scale("+(1+G.kick*.6+.17*G.moving)+")",Et("hitmark").style.opacity=String(G.hit*9),Et("hitmark").style.color=G.impact>0?"#ffbd75":G.critical?"#ff7034":"white",Et("loadingCell").hidden=G.reload===0||!!G.swing||!!G.climb,Le("#loadingCell i").style.width=(1-G.reload/jo)*100+"%",xn("callout",B.delay>0?(B.wave===1?"Survive "+iu+" waves":"Wave "+wo(B.wave-1)+" clear")+"  \xB7  "+Math.ceil(B.delay):"");let Ce="";B.time<7&&(S.touch?Ce=B.time>3.65?"\u2191  Jump or climb  /  Fist  Melee":"Left stick to move  /  Drag to look":S.locked?Ce=ut?"F  Spawn   /   V  Melee   /   M  Map":"WASD  Move   /   Click  Fire   /   V  Melee   /   M  Map":Ce="Drag to look  /  X  Fire  /  V  Melee  /  P  Pause");let fe=B.freight.action(G);ot.hidden=!fe,fe&&(xn("freightAction",fe),xn("freightLabel",fe==="Unlock tunnel"?"B1  \u21C4  P2  \xB7  Both gates":fe==="Unlock shutter"?"Freight 01  \xB7  Manual release":fe.startsWith("Ride")?"Walk out to "+(Zt(G)?"B1":"Service Alley"):"Freight 01  \xB7  "+(Zt(G)?"B1":"Service Alley")));let P=Hh(G);if(xt.hidden=!P,P){xn("jukeAction",t.action);let A=Math.floor(t.time),k=Math.floor(A/60)+":"+wo(A%60);xn("jukeTitle",t.failed?"Audio unavailable":t.engaged?t.muted?"Muted":t.playing?"tronnald  \xB7  "+k:"Loading record\u2026":"Stratospheric Dogfight"),xt.classList.toggle("spinning",t.playing),Et("jukeTime").style.transform="scaleX("+(t.duration?t.time/t.duration:0)+")"}Et("help").hidden=!Ce||P||!!fe||!!B.freight.hint(G),xn("help",Ce),Vt.clearRect(0,0,360,360);for(let A of B.mobs)if(A.hp>0){if(Zt(A)!==Zt(G)&&Math.abs(A.y-G.y)>2.2)continue;let k=A.x-G.x,K=A.z-G.z,it=Math.hypot(k,K),Z=Math.atan2(k,-K)-G.yaw;if(Math.cos(Z)>.76&&it>2)continue;Vt.save(),Vt.translate(180,180),Vt.rotate(Z),Vt.fillStyle=it<3?"#ff4917":it<9?"#ff8242":"#f4e7c8",Vt.globalAlpha=We(1.1-it*.035,.42,.97),Vt.beginPath(),Vt.moveTo(0,-169),Vt.lineTo(-10,-150),Vt.lineTo(0,-155),Vt.lineTo(10,-150),Vt.closePath(),Vt.shadowColor="black",Vt.shadowBlur=5,Vt.fill(),Vt.restore()}}function J(B){let G=n.material.uniforms,ut=n.w/n.h;if(n.street.syncItems(c==="home"?a:l),n.street.syncFreight(c==="home"?a.freight:l.freight),n.street.syncRecord(t.playing,t.time,t.pulse()),c==="home"){let Dt=ut<1?.216-ut*.45:-.06;n.view(-.7,1.26,14.6,Dt+.008*Math.sin(p*.23),ut<1?.134:.078,0,ut<1?72:60);for(let It of a.mobs)It.walk=It.id*2+Math.sin(p*1.84+It.id)*.24;r.update(a.mobs,p+1.5),G.flash.value=0,o.update(0),n.draw(p+.43,_.rain)}else{let Dt=l,It=Dt.p,I=_.bob?It.moving*(1-It.aim):0;r.update(Dt.mobs,Dt.time);let ae=(ut<1?77:65)-It.aim*20;n.view(It.x,It.y+It.eye+Ke(It.x,It.y)+Math.sin(2*It.bob)*.021*I-(_.bob?It.land*.052:0),It.z,It.yaw,It.pitch,.008*I*Math.cos(It.bob)+(_.bob?It.impact*.096:0),ae),G.pulse.value.set(It.x+Math.sin(It.yaw),It.y+It.eye+Ke(It.x,It.y)-.1,It.z-Math.cos(It.yaw)),G.flash.value=It.flash/.075,o.update(B);for(let Ut of Dt.effects)i.play(Ut,Dt),["hit","kill","impact"].includes(Ut.kind)&&o.fire(Ut,n.camera,It.aim);Dt.effects.length=0,n.draw(Dt.time,_.rain),s.draw(n.renderer,Dt,ut),h()&&se()}}function nt(B){if(bi.stopped()||(requestAnimationFrame(nt),document.hidden)||!h()&&!d&&(c!=="home"||b.open||y.open||B-m<1e3/(tr?15:24)))return;let G=We((B-f)/1e3,0,.12);if(f=B,m=B,d=!1,h()){for(u+=G;u>=$o;)l.tick(S.read($o)),u-=$o;l.state!=="running"&&(c="end",R())}else c==="home"&&(p+=G);J(G),g++,B-x>700&&(xn("fps",Math.round(g*1e3/(B-x))+" FPS"),g=0,x=B)}if(window.addEventListener("resize",()=>{n.resize(),d=!0}),w(),R(),await Ii("Lighting Mercer Street",92),J(0),e.isContextLost())throw new Error("Lost graphics context at startup");bi.ready(),x=f=performance.now(),requestAnimationFrame(nt)}ey().catch(i=>{console.error(i),bi.fail("Startup interrupted","Use low graphics to restart. If the error returns, open the private game link in a standalone browser.")});})();
