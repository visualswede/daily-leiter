/* The window: painted streets, lens blur, water, fog and frost, from the 2026-12-22 glass study. */
{
const $=i=>document.getElementById(i),W=393,H=852,K=1.4;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

/* ---------- invented streets, painted flat, then put through a lens ---------- */
const kit=(g,seed)=>{const r=rng(seed);const q={r,
 R(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)},
 G(x,y,w,h,...s){const l=g.createLinearGradient(0,y,0,y+h);s.forEach((c,i)=>l.addColorStop(i/(s.length-1),c));g.fillStyle=l;g.fillRect(x,y,w,h)},
 L(c,x,y,a){g.fillStyle=c;g.beginPath();g.arc(x,y,a,0,7);g.fill()},
 Q(c,...p){g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()},
 RR(c,x,y,w,h,a){g.fillStyle=c;g.beginPath();g.moveTo(x+a,y);g.arcTo(x+w,y,x+w,y+h,a);g.arcTo(x+w,y+h,x,y+h,a);g.arcTo(x,y+h,x,y,a);g.arcTo(x,y,x+w,y,a);g.fill()},
 S(c,w,...p){g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()},
 tex(x,y,w,h,n,cs,a){for(let i=0;i<n;i++){g.globalAlpha=a*r();q.R(cs[r()*cs.length|0],x+r()*w,y+r()*h,4+r()*22,1.5+r()*4)}g.globalAlpha=1},
 win(x,y,nx,ny,w,h,gx,gy,lit,dark,p){for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const on=r()<p*.8,b=.35+.65*r();g.globalAlpha=1;q.R(dark,x+i*gx,y+j*gy,w,h);if(on){g.globalAlpha=b;q.R(lit[r()*lit.length|0],x+i*gx,y+j*gy+(r()<.4?h*.35:0),w,h*(r()<.4?.62:1));g.globalAlpha=1}if(on){g.globalAlpha=.35;q.R('#3a2412',x+i*gx+r()*w*.6,y+j*gy+h*.4,w*.3,h*.6);g.globalAlpha=1}}},
 mirror(y,h,a,sx){const t=cv(g.canvas.width,Math.round(h*K));t.getContext('2d').drawImage(g.canvas,0,(y-h/sx)*K,g.canvas.width,h/sx*K,0,0,t.width,t.height);g.save();g.beginPath();g.rect(0,y,W,h);g.clip();g.translate(0,y*2+h-y);g.scale(1,-1);g.globalAlpha=a/3;for(const d of[-4,0,4])g.drawImage(t,d,0,W,h);g.restore();for(let i=0;i<70;i++){g.globalAlpha=.10+.2*r();q.R('#0d1a1d',r()*W-30,y+r()*h,30+r()*120,1+r()*2.5)}g.globalAlpha=1}};return q};
const paint={
 rain(g){const k=kit(g,71);k.G(0,0,W,H,'#2b4648','#3c5a59','#182628');
  k.R('#40282280'.slice(0,7),-5,0,170,345);k.tex(0,0,165,330,240,['#6b3a2c','#2a1a17','#573329'],.5);k.win(14,24,4,3,20,38,37,66,['#f2b45a','#e79a3c'],'#1a2324',.4);
  k.R('#12201f',10,226,142,116);k.R('#8fd8c4',18,250,60,72);k.R('#ffd98f',84,250,56,72);k.R('#23433d',34,268,14,54);k.Q('#a02a18',[4,226],[158,226],[168,247],[-4,247]);
  k.R('#1b2b30',165,40,90,300);k.win(176,60,3,5,14,26,26,48,['#efbf72','#9fd3c9'],'#10191c',.35);
  k.R('#101a1e',255,-5,150,350);k.win(270,30,4,5,17,30,32,56,['#f6b550','#ffd894'],'#0a1114',.28);
  k.R('#ff5a2a',246,120,13,84);k.R('#ffd0a0',249,128,7,68);
  k.S('#0b1214',5,[330,350],[330,70],[290,62]);k.L('#fff0c8',290,68,8);k.L('#ff3216',214,96,6);
  k.RR('#e9a51c',-60,204,268,138,14);k.R('#c47f10',-60,300,268,42);k.R('#17120a',-60,286,268,5);k.R('#17120a',-60,308,268,4);
  for(let i=0;i<6;i++){k.RR('#1c2a2b',-48+i*42,222,33,40,4);if(i%2)k.R('#ffdf9a',-42+i*42,228,20,10);k.L('#3a2a20',-32+i*42,254,8)}
  k.L('#0c0d0d',20,342,22);k.L('#0c0d0d',160,342,22);k.L('#ff2f10',200,292,7);k.L('#ff2f10',200,276,5);k.L('#ffb02a',198,216,5);
  k.RR('#22343a',286,288,120,46,12);k.RR('#1a282d',306,262,88,34,12);k.L('#fff6df',292,310,8);k.L('#fff6df',352,312,8);
  k.R('#16262a',0,345,W,H);k.mirror(345,140,.85,1.15)},
 snow(g){const k=kit(g,19);k.G(0,0,W,340,'#8496a1','#aebbc0','#cdd3d2');
  k.R('#59382f',-5,112,176,240);k.tex(0,116,168,226,260,['#7d4c3d','#3e2722','#8f6353'],.55);k.R('#eef1f0',-5,104,184,12);k.win(12,136,4,2,22,42,40,68,['#ffc468','#f0a844'],'#2c3336',.55);
  k.R('#2a2220',6,274,154,70);k.R('#ffcf7c',14,284,60,54);k.R('#ffb650',84,284,40,54);k.R('#6e3b1c',30,304,10,34);k.R('#5e3318',52,308,12,30);k.Q('#31514d',[0,268],[166,268],[176,288],[-6,288]);k.R('#f0f3f2',0,263,168,8);
  k.R('#7f8d92',176,176,74,170);k.R('#eef1f0',172,170,82,9);k.win(188,196,2,2,16,30,30,56,['#ffd48a'],'#4c5a60',.5);
  k.R('#333f45',250,44,150,304);k.tex(250,50,140,290,140,['#465359','#28343a'],.5);k.R('#eef1f0',244,36,160,12);k.win(268,74,3,4,20,36,40,60,['#ffc872'],'#1e292e',.25);
  k.R('#d23a16',166,122,24,92);k.R('#ffd9b8',173,132,9,70);
  k.S('#262d30',5,[236,360],[236,20]);k.S('#262d30',3,[210,42],[264,42]);k.S('#2e363a',1.6,[0,60],[236,36],[W,14]);k.S('#2e363a',1.6,[0,78],[236,46],[W,30]);
  k.G(0,340,W,H,'#c4ccd0','#e4e8e7');k.Q('#8d989d',[0,392],[W,366],[W,384],[0,424]);k.Q('#a5afb3',[0,446],[W,398],[W,404],[0,462]);
  k.RR('#3d5560',262,292,170,62,10);k.RR('#2b3c45',318,262,90,40,12);k.R('#eef1f0',318,256,80,9);k.R('#e6ebea',262,288,58,7);k.L('#ff2c0c',268,316,7);k.L('#15191b',300,354,17);k.R('#e9eceb',0,338,170,16);k.Q('#1d1512',[W+5,130],[338,150],[318,220],[326,300],[296,360],[284,470],[W+5,470]);k.Q('#7a2414',[W+5,235],[352,250],[330,330],[318,470],[W+5,470])},
 gray(g){const k=kit(g,33);k.G(0,0,W,350,'#a4aca8','#b9beb7');
  k.R('#747d76',-5,90,216,262);k.tex(0,92,210,250,220,['#8b938b','#5f6862','#99a198'],.5);k.win(16,112,5,2,20,40,39,66,['#e9c98a'],'#434d4b',.18);
  k.R('#353f3e',6,256,196,90);k.R('#dfe2cf',16,276,80,62);k.R('#cfd8cc',106,276,58,62);for(let i=0;i<4;i++)k.L('#6d7f7e',30+i*20,318,8);k.R('#c5341a',6,244,196,24);k.R('#f3e3c8',26,250,92,11);
  k.R('#8e8371',211,130,84,220);k.win(224,150,2,3,18,32,34,58,['#f1cf8c'],'#4b463d',.3);
  k.R('#59635f',295,64,110,290);k.win(312,90,2,4,22,36,42,60,['#e6c27a'],'#37403e',.2);
  k.S('#3a3a34',9,[262,356],[258,180],[232,70]);k.S('#3a3a34',4,[258,200],[300,110],[340,60]);k.S('#3a3a34',3,[248,140],[200,70],[180,20]);k.S('#3a3a34',2.4,[300,110],[306,40]);k.S('#3a3a34',2.4,[232,70],[250,10]);
  k.G(0,350,W,H,'#7e8582','#969c97');k.R('#c9ccc4',0,350,W,12);
  k.RR('#5b7a80',150,302,210,54,12);k.RR('#41585d',194,270,116,44,16);k.R('#a8b8b6',204,280,44,26);k.R('#94a6a5',256,280,42,26);k.L('#1c2020',196,356,18);k.L('#1c2020',318,356,18);k.L('#e2492a',153,322,6);k.L('#f2ead2',356,322,6);
  k.L('#e8b32c',350,236,15);k.S('#4a4c46',4,[350,250],[350,356]);k.mirror(364,110,.35,1)},
 sun(g){const k=kit(g,57);k.G(0,0,W,360,'#1f5689','#5f95ba');
  k.R('#d58a26',70,54,190,310);k.tex(70,54,190,310,300,['#ea9f38','#bc721a','#f0b355'],.45);k.R('#f7e6c4',70,46,196,12);
  k.RR('#173a55',104,92,44,74,3);k.R('#f3dfb8',124,92,4,74);k.RR('#173a55',182,92,44,74,3);k.R('#f3dfb8',202,92,4,74);k.R('#f7e6c4',98,166,56,7);k.R('#f7e6c4',176,166,56,7);
  k.R('#9e2410',262,-5,150,370);k.tex(262,0,140,360,320,['#bd3519','#7d1a0b','#d1512e'],.5);k.R('#f1d6a4',300,206,60,150);k.R('#20323f',310,220,40,140);k.R('#0f1a22',330,220,3,140);
  k.R('#2c5c50',120,244,66,122);k.R('#dfe9da',130,256,46,44);k.R('#ffe9b0',88,214,130,10);
  g.globalCompositeOperation='multiply';k.Q('#54497a',[60,-5],[128,-5],[270,360],[196,360]);k.Q('#54497a',[262,-5],[330,-5],[410,150],[410,250]);k.S('#5c5180',9,[200,0],[372,362]);k.S('#5c5180',5,[40,120],[410,214]);g.globalCompositeOperation='source-over';
  k.G(0,356,W,H,'#e6d3ac','#cfae78');k.Q('#5a4a5e',[90,356],[200,356],[393,470],[393,500],[210,500]);
  k.RR('#f2ead8',210,300,230,62,16);k.RR('#28455c',262,266,130,46,18);k.L('#fffdf2',238,322,6);k.L('#ffffff',300,276,5);k.L('#14181b',262,362,20);k.R('#d9371a',212,318,9,16);
  k.R('#0c0f14',-5,-5,82,H);k.R('#1d2027',72,-5,9,H);k.R('#0c0f14',330,-5,80,H);k.R('#262128',324,-5,8,H)},
 cold(g){const k=kit(g,91);k.G(0,0,W,350,'#142b48','#2f5a80','#d08a62');
  k.Q('#0d1a2b',[-10,360],[-10,180],[70,112],[164,182],[164,360]);k.Q('#9db7cc',[-14,182],[70,104],[170,184],[164,188],[70,114],[-10,190]);k.R('#ffb63e',30,214,34,46);k.R('#0d1a2b',46,214,3,46);k.R('#ffcf73',96,214,34,46);k.R('#0d1a2b',112,214,3,46);k.R('#5a2413',70,286,30,68);k.L('#fff0b8',112,290,6);
  k.R('#0a1524',150,120,16,66);
  k.Q('#0b1625',[196,360],[196,214],[290,150],[400,214],[400,360]);k.Q('#8fabc3',[188,218],[290,142],[404,214],[404,222],[290,152],[196,222]);k.R('#ff9f2e',226,240,44,50);k.R('#0b1625',246,240,4,50);k.R('#ffd98a',300,300,66,54);k.R('#7a4a1e',300,318,66,3);k.R('#7a4a1e',300,336,66,3);
  k.S('#060d17',7,[182,366],[182,40]);k.S('#060d17',2,[0,66],[182,52],[W,80]);k.L('#fff3cf',196,60,7);k.S('#060d17',4,[182,54],[198,54]);
  k.G(0,352,W,H,'#6f93b3','#9db8cc');k.Q('#3d617f',[120,360],[230,360],[340,470],[40,470]);k.Q('#ffc069',[290,356],[372,356],[393,400],[270,400]);k.RR('#0f1d2c',18,318,120,42,12);k.RR('#0b1623',42,296,66,30,12);k.L('#ff2a10',134,334,6);k.L('#ff2a10',22,334,5);k.R('#0a0f16',238,-5,30,H);k.R('#1a2735',262,-5,5,H)}
};
/* fern frost, grown inward from the edges of the pane */
const frost=()=>{const c=cv(W*K|0,H*K|0),g=c.getContext('2d'),r=rng(8);g.scale(K,K);g.lineCap='round';let n=0;
 const fern=(x,y,a,l,w,d)=>{const curl=(r()-.5)*.09;for(let i=0;i<l&&n<60000;i++,n++){const X=x+Math.cos(a)*2.6,Y=y+Math.sin(a)*2.6,k=1-i/l;g.strokeStyle=`rgba(255,255,255,${.16+.5*r()*k})`;g.lineWidth=w*k+.25;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();x=X;y=Y;a+=curl+(r()-.5)*.1;if(d&&i>1)for(const s of[-1,1])if(r()<.82)fern(x,y,a+s*(.85+r()*.3),l*(d>1?.42:.3)*k+2,w*.55,d-1)}};
 const E=[[0,1,0],[1,-1,Math.PI],[2,0,Math.PI/2]];for(let i=0;i<44;i++){const e=r();let x,y,a;if(e<.36){x=-4;y=r()*470;a=(r()-.5)*1.3}else if(e<.72){x=W+4;y=r()*470;a=Math.PI+(r()-.5)*1.3}else{x=r()*W;y=-4;a=Math.PI/2+(r()-.5)*1.2}fern(x,y,a,16+r()*22,1.7,2)}return c};

/* ---------- scenes: the light, ink and glass for each street ---------- */
const D={
 rain:{wc:'#fff',ink:'#13201f',paper:'#ced6d2',fog:.3,lens:10,fig:[1,'#0a1214','#8d2112'],sp:.012},
 snow:{wc:'#fff',ink:'#1d2427',paper:'#e1e5e4',fog:.34,lens:12,fig:[0,'#1c2226','#d8401a'],sp:.008},
 gray:{wc:'#1c2321',ink:'#1c2321',paper:'#d5d8d2',fog:.9,lens:9,fig:[0,'#2a302e','#b5321a'],sp:.009},
 sun:{wc:'#fff',ink:'#2a1d14',paper:'#eee3ce',fog:.05,lens:10,fig:[0,'#15161c','#15161c'],sp:.011},
 cold:{wc:'#fff',ink:'#15222e',paper:'#d6e0e8',fog:.42,lens:18,fig:[0,'#07101b','#c23c18'],sp:.006}
};

/* ---------- gl ---------- */
const C=$('v');let gl=C.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});
const VS='attribute vec2 p;varying vec2 u;uniform float fl;void main(){u=p*.5+.5;if(fl>.5)u.y=1.-u.y;gl_Position=vec4(p,0.,1.);}';
const BLUR=`precision highp float;varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float rad,hot;
void main(){vec3 a=vec3(0.);float s=0.;for(int i=0;i<150;i++){float f=float(i),r=sqrt((f+.5)/150.),g=f*2.39996;vec2 o=vec2(cos(g),sin(g))*r*rad*px;vec3 c=texture2D(t,clamp(u+o,.001,.999)).rgb;c*=c;float w=1.+hot*pow(max(c.r,max(c.g,c.b))*dot(c,vec3(.45,.4,.15)),2.);w*=.85+.3*r;a+=c*w;s+=w;}gl_FragColor=vec4(sqrt(a/s),1.);}`;
const MAIN=`precision highp float;varying vec2 u;uniform sampler2D A,B,X,DR,FG,FR;uniform float T,fog,snow,sun,cold,rain,fx,umb,top,off,cut;uniform vec3 paper,coat,hat;uniform vec2 sz;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}
float cap(vec2 p,vec2 a,vec2 b,float r){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
vec3 who(vec3 c,vec2 p,float s){vec2 q=p*vec2(393.,852.);float x=fx*393.;float bob=sin(T*4.2)*1.2,st=sin(T*4.2)*7.;q.y-=bob;
 float d=cap(q,vec2(x,322.),vec2(x+1.,362.),13.);d=min(d,cap(q,vec2(x,366.),vec2(x+st,402.),5.5));d=min(d,cap(q,vec2(x,366.),vec2(x-st,402.),5.5));
 float hd=length(q-vec2(x,297.))-9.;c=mix(c,coat,smoothstep(s,-s,d)*.96);c=mix(c,mix(hat,coat,umb),smoothstep(s,-s,hd)*.96);
 float um=max(length((q-vec2(x+4.,290.))*vec2(.82,1.))-34.,q.y-284.);c=mix(c,hat,umb*smoothstep(s,-s,um)*.97);return c;}
vec3 near(vec2 p){return who(texture2D(A,p).rgb,p,2.);}vec3 far(vec2 p){return who(texture2D(B,p).rgb,p,8.);}
float flakes(vec2 p,float sc,float sp,float soft,float sd){p.x+=sin(p.y*3.+T*.25+sd)*.03+T*.012*sc*.1;p.y-=T*sp;vec2 g=p*sc,i=floor(g),f=fract(g)-.5;float r=h(i+sd);vec2 o=(vec2(h(i+sd+3.1),h(i+sd+9.7))-.5)*.6;float z=.05+.13*h(i+sd+5.);return step(.52,r)*smoothstep(z,z*soft,length(f-o))*(.45+.55*r);}
void main(){vec2 p=vec2(u.x,min(u.y*top+off,1.));vec2 asp=vec2(1.,852./393.);
 float low=smoothstep(cut-.12,cut,u.y);
 vec3 c=far(p);
 if(snow>.5){vec2 s=p*asp;float f=flakes(s,9.,.05,.55,1.)*.75+flakes(s,15.,.04,.35,7.)*.6+flakes(s,26.,.028,.2,13.)*.6;c=mix(c,vec3(.97,.98,.98),clamp(f,0.,.92));}
 if(sun>.5){float fl=pow(max(0.,1.-length((u-vec2(.98,.02))*vec2(1.,1.5))),2.6);c+=vec3(1.,.72,.36)*fl*.55;float sm=smoothstep(.52,.86,fbm(u*vec2(4.,16.)+vec2(u.y*5.,0.)));c+=vec3(1.,.86,.62)*sm*(.05+.22*fl);float du=step(.9965,h(floor(u*sz/2.6)));c+=vec3(1.,.9,.7)*du*(.1+.35*fl);}
 float fm=texture2D(FG,p).r;float br=fbm(u*vec2(5.,9.)+3.);float f=fog*fm*(.72+.5*br);f*=mix(1.,.55+.75*u.y,.6);f=clamp(f,0.,.95);
 vec3 mist=mix(texture2D(X,p).rgb,paper,.36+.2*fog);mist+=(h(floor(u*sz/1.5))-.5)*.05*fog;c=mix(c,mist,f);
 float wet=(1.-fm)*fog;c=mix(c,near(p+vec2(0.,(n2(u*vec2(30.,8.))-.5)*.008)),clamp(wet*1.1,0.,.82)*(1.-low));
 if(cold>.5){vec2 fu=vec2(u.x,u.y*top);vec4 k=texture2D(FR,fu);vec2 e=1./sz*2.5;float a=k.a,ax=texture2D(FR,fu+vec2(e.x,0.)).a-a,ay=texture2D(FR,fu+vec2(0.,e.y)).a-a;vec2 ed=min(u,1.-u);float rim=smoothstep(.2,-.02,min(ed.x,u.y*1.6)+(fbm(u*7.)-.5)*.2);vec3 rf=texture2D(X,p+vec2(ax,ay)*.12).rgb;vec3 ice=mix(rf*1.15+.12,vec3(.9,.95,1.),.3+.45*a);ice+=max(0.,ax+ay)*.45;c=mix(c,ice,clamp(rim*.62+a*.9,0.,.95));}
 vec4 d=texture2D(DR,p);float m=smoothstep(.28,.5,d.a);if(m>0.){vec2 n=(d.rg*2.-1.);vec2 q=vec2(p.x+n.x*.30,p.y*.55+.13+n.y*.22);q=clamp(q,.01,.99);q.y=min(q.y,.5);vec3 w=near(q);w=w*1.06+.015;float e=length(n);w*=1.-.62*smoothstep(.55,1.,e)*smoothstep(-.6,.7,-n.y+.25);w+=vec3(.9,.95,.95)*smoothstep(.34,.0,length(n-vec2(-.42,-.5)))*.55;w+=smoothstep(.6,1.,e)*smoothstep(.1,.9,n.y)*.13;c=mix(c,w,m*(1.-.55*low));}
 vec3 X3=texture2D(X,p).rgb;float l=dot(X3,vec3(.3,.6,.1));c+=vec3(.10,.03,.008)*smoothstep(.35,.8,l)*(1.-low);
 c=mix(c,mix(paper,c,.07),low);
 vec3 t=c*c;t=t*(1.+t*.25)/(1.+t*.34);t=sqrt(max(t,0.));float g=dot(t,vec3(.3,.59,.11));t=mix(vec3(g),t,mix(1.13,1.,low));t=mix(t,t*vec3(1.02,1.,.97)+vec3(.012,.008,.018)*(1.-t),1.-low);
 float gr=(h(u*sz+fract(T*7.)*91.)+h(u*sz*.5+fract(T*5.)*37.)-1.);t+=gr*mix(.075,.022,low)*(1.-.45*g);
 float v=length((u-vec2(.5,.27))*vec2(1.,1.25));t*=1.-.3*smoothstep(.4,.9,v)*(1.-low);
 gl_FragColor=vec4(t,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const prog=f=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);const c={};return{p,u:n=>c[n]??(c[n]=gl.getUniformLocation(p,n))}};
const tex=(w,h)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w||1,h||1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);return t};
const up=(t,c)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c)};
let PB,PM,src,tA,tB,tX,tD,tF,tR,fbo,fr;const TW=W*K|0,TH=H*K|0;
const setup=()=>{PB=prog(BLUR);PM=prog(MAIN);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);src=tex();tA=tex(TW,TH);tB=tex(TW,TH);tX=tex(TW>>2,TH>>2);tD=tex();tF=tex();tR=tex();fbo=gl.createFramebuffer()};
const pass=(from,to,w,h,rad,hot)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,to,0);gl.viewport(0,0,w,h);gl.useProgram(PB.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,from);gl.uniform1i(PB.u('t'),0);gl.uniform1f(PB.u('fl'),0);gl.uniform2f(PB.u('px'),1/W,1/H);gl.uniform1f(PB.u('rad'),rad);gl.uniform1f(PB.u('hot'),hot);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindFramebuffer(gl.FRAMEBUFFER,null)};

/* ---------- water ---------- */
const Z=1.5,DW=W*Z|0,DH=H*Z|0,dc=cv(DW,DH),dg=dc.getContext('2d'),bc=cv(DW,DH),bg=bc.getContext('2d'),fc=cv(W>>1,H>>1),fg=fc.getContext('2d');dg.scale(Z,Z);bg.scale(Z,Z);fg.scale(.5,.5);
const spr=[0,1,2,3].map(v=>{const c=cv(64,64),g=c.getContext('2d'),I=g.createImageData(64,64),r=rng(v*77+5),a=r()*6,b=r()*6;for(let y=0;y<64;y++)for(let x=0;x<64;x++){const X=(x-31.5)/31.5,Y=(y-31.5)/31.5,t=Math.atan2(Y,X),R=.86+.07*Math.sin(2*t+a)+.045*Math.sin(3*t+b),d=Math.hypot(X,Y)/R,i=(y*64+x)*4,e=Math.min(1,d);const k=e*e*.55+e*.45;I.data[i]=127.5+127*Math.cos(t)*k;I.data[i+1]=127.5+127*Math.sin(t)*k;I.data[i+2]=0;I.data[i+3]=255*Math.max(0,Math.min(1,(1-d)*4.5+.12))}g.putImageData(I,0,0);return c});
let drops=[],R=rng(3),cur='rain';
const bead=(g,x,y,r,q=1)=>g.drawImage(spr[R()*4|0],x-r,y-r*q,r*2,r*2*q);
const blot=(x,y,r)=>{const l=fg.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,'#000');l.addColorStop(.6,'#000');l.addColorStop(1,'rgba(0,0,0,0)');fg.fillStyle=l;fg.fillRect(x-r,y-r,r*2,r*2)};
const pool=()=>{R=rng(3);drops=[];bg.clearRect(0,0,W,H);fg.fillStyle='#fff';fg.fillRect(0,0,W,H);
 const n={rain:1500,snow:170,gray:420}[cur]||0;for(let i=0;i<n;i++){const z=R();bead(bg,R()*W,R()*H,.7+z*z*z*(cur==='rain'?4.6:2.6),1+R()*.25)}
 const m={rain:34,snow:7,gray:9}[cur]||0;for(let i=0;i<m;i++)drops.push({x:R()*W,y:R()*H*.62,r:cur==='rain'?3.6+R()*5:2.6+R()*2.4,v:0,s:spr[R()*4|0],w:R()*200});
 if(cur==='gray'){for(let p=0;p<3;p++)for(let i=0;i<70;i++){const t=i/69;blot(118+p*9+t*(225-p*22),352-t*92+p*25+Math.sin(t*3.1)*-26,21-6*t)}for(let i=0;i<4;i++){const a=[142,171,246,262][i],y=[388,392,362,350][i],l=[62,24,88,30][i];for(let j=0;j<l;j+=2)blot(a+Math.sin(j*.1)*1.5,y+j,2.2);bead(bg,a,y+l,2.8,1.4)}}
 if(cur!=='gray')for(let i=0;i<drops.length;i++){const d=drops[i];const l=30+R()*170;for(let j=0;j<l;j+=2){bg.globalCompositeOperation='destination-out';bg.beginPath();bg.arc(d.x+Math.sin(j*.05+i)*2,d.y-j,d.r*.8,0,7);bg.fill();bg.globalCompositeOperation='source-over';blot(d.x+Math.sin(j*.05+i)*2,d.y-j,d.r*1.2);if(R()<.07)bead(bg,d.x+Math.sin(j*.05+i)*2,d.y-j,.8+R()*1.3,1.3)}}};
let tick=0;const water=()=>{tick++;const wet=cur==='rain'||cur==='gray'||cur==='snow';if(!wet)return;
 if(tick%6===0){fg.fillStyle='rgba(255,255,255,.012)';fg.fillRect(0,0,W,H)}
 if(cur==='rain')for(let i=0;i<3;i++){const z=R();bead(bg,R()*W,R()*H*.6,.6+z*z*2.2,1.1)}
 if(R()<({rain:.055,gray:.008,snow:.006}[cur])&&drops.length<46)drops.push({x:R()*W,y:R()*H*.4,r:cur==='rain'?2.6+R()*4:2.2+R()*2,v:0,s:spr[R()*4|0],w:R()*120});
 dg.clearRect(0,0,W,H);dg.drawImage(bc,0,0,W,H);
 for(const d of drops){if(d.w>0){d.w--;d.r+=cur==='rain'?.004:.0015}else{d.v+=(.05+d.r*.012-d.v*.035);if(R()<.018){d.v*=.12;d.w=R()*60}const v=d.v*(cur==='rain'?1:.45);d.y+=v;d.x+=(R()-.5)*.5*Math.min(1,v);bg.globalCompositeOperation='destination-out';bg.beginPath();bg.arc(d.x,d.y,d.r*.95,0,7);bg.fill();bg.globalCompositeOperation='source-over';blot(d.x,d.y,d.r*1.35);if(R()<.05*v){bead(bg,d.x+(R()-.5),d.y-d.r*2,.7+R()*1.2,1.3);d.r*=.985}}
  const q=1.12+Math.min(.7,d.v*.28);dg.drawImage(d.s,d.x-d.r,d.y-d.r*q,d.r*2,d.r*2*q)}
 drops=drops.filter(d=>d.y<H*.98&&d.r>1.3)};

/* ---------- run ---------- */
let t0=0,T=0,last=0;const still=matchMedia('(prefers-reduced-motion:reduce)');
/* The study is 393x852 with paper from 52.5% down. On shorter screens the paper starts just above the
   headline and the street is cropped from the top, never squashed. At 393x852 this changes nothing. */
let view={top:1,off:0,cut:.525},shown=false;
const frame=()=>{const s=$('s').getBoundingClientRect(),c=$('c').getBoundingClientRect();if(!s.height||!c.height)return;
 const cut=Math.max(.13,Math.min(.525,(c.top-s.top)/s.height-.016)),top=Math.min(1,s.height/s.width*W/H);view={top,off:Math.max(0,.525-cut*top),cut};
 C.style.touchAction=document.documentElement.scrollHeight>innerHeight+1?'pan-y':'none'};
const size=()=>{const b=C.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2),w=Math.round(b.width*k),h=Math.round(b.height*k);if(C.width!==w||C.height!==h){C.width=w;C.height=h}};
const draw=()=>{const d=D[cur];size();gl.viewport(0,0,C.width,C.height);gl.useProgram(PM.p);[[tA,'A'],[tB,'B'],[tX,'X'],[tD,'DR'],[tF,'FG'],[tR,'FR']].forEach(([t,n],i)=>{gl.activeTexture(gl.TEXTURE0+i);if(n==='DR')up(t,dc);else if(n==='FG')up(t,fc);else gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(PM.u(n),i)});
 const f=(n,v)=>gl.uniform1f(PM.u(n),v);f('fl',1);f('T',T);f('fog',d.fog);f('top',view.top);f('off',view.off);f('cut',view.cut);f('umb',d.fig[0]);for(const k of['snow','sun','cold','rain'])f(k,cur===k?1:0);const span=1.7,x=((T*d.sp*1.6+.92)%span)-.3;f('fx',cur==='gray'||cur==='sun'?1.08-x:x);
 gl.uniform3fv(PM.u('paper'),hex(d.paper));gl.uniform3fv(PM.u('coat'),hex(d.fig[1]));gl.uniform3fv(PM.u('hat'),hex(d.fig[2]));gl.uniform2f(PM.u('sz'),C.width,C.height);gl.drawArrays(gl.TRIANGLES,0,3)};
const load=k=>{cur=k;const d=D[k];
 if(!gl){$('s').style.background=d.paper;return}
 const c=cv(TW,TH),g=c.getContext('2d');g.scale(K,K);paint[k](g);up(src,c);pass(src,tA,TW,TH,k==='gray'?4.5:1.3,k==='gray'?8:2);pass(tA,tB,TW,TH,d.lens,26);const t2=tex(TW,TH);pass(tB,t2,TW,TH,1.6,0);gl.deleteTexture(tB);tB=t2;pass(tB,tX,TW>>2,TH>>2,34,3);
 if(k==='cold'){fr=fr||frost();up(tR,fr)}
 pool();dg.clearRect(0,0,W,H);dg.drawImage(bc,0,0,W,H);T=0;frame();water();draw()};

/* The loop only exists while it is wanted: stopped when hidden, never started under reduced motion. */
let raf=0;
const loop=t=>{raf=requestAnimationFrame(loop);if(t-last<30)return;const dt=Math.min(.06,(t-last)/1e3);last=t;T+=dt;water();draw()};
const run=()=>{const go=gl&&shown&&!document.hidden&&!still.matches;if(go&&!raf)raf=requestAnimationFrame(loop);if(!go&&raf){cancelAnimationFrame(raf);raf=0}};
document.addEventListener('visibilitychange',run);still.addEventListener('change',run);
const refit=()=>{if(!shown)return;frame();if(gl&&!raf)draw()};
new ResizeObserver(refit).observe($('s'));new ResizeObserver(refit).observe($('c'));

let dn=false,lp=null;const wipe=e=>{if(!dn||!gl||!shown)return;const b=C.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*W,y=((e.clientY-b.top)/b.height*view.top+view.off)*H,[a,c]=lp||[x,y],n=Math.max(1,Math.hypot(x-a,y-c)/5|0);for(let i=1;i<=n;i++){const X=a+(x-a)*i/n,Y=c+(y-c)*i/n;blot(X,Y,19);bg.globalCompositeOperation='destination-out';bg.beginPath();bg.arc(X,Y,16,0,7);bg.fill();bg.globalCompositeOperation='source-over'}lp=[x,y];if(!raf){dg.clearRect(0,0,W,H);dg.drawImage(bc,0,0,W,H);for(const d of drops)dg.drawImage(d.s,d.x-d.r,d.y-d.r*1.12,d.r*2,d.r*2.24);draw()}};
C.addEventListener('pointerdown',e=>{dn=true;lp=null;wipe(e)});C.addEventListener('pointermove',wipe);for(const x of['pointerup','pointercancel','pointerleave'])C.addEventListener(x,()=>dn=false);

if(gl)try{setup()}catch(e){console.warn('Glass is off:',e);gl=null}
C.addEventListener('webglcontextlost',e=>{e.preventDefault();shown=false;run()});
C.addEventListener('webglcontextrestored',()=>{setup();shown=true;load(cur);run()});

window.Glass={
 has:k=>Object.hasOwn(D,k),
 show(k){const d=D[k];$('s').style.color=d.ink;$('g').style.borderColor=d.ink;
  const w=gl?d.wc:d.ink;$('wx').style.color=w;$('wx').style.textShadow=w==='#fff'?'0 0 10px #0009':'none';
  shown=true;load(k);run()}
};
}
