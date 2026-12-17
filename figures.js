import {engraving,loom} from './weaving.js'
// Parameterised surfaces. Distance along each thread drives both the unfurling
// and the later passage through it. The material stays attached as it turns.
export const figure=engraving+`
uniform float kind, turn, energy, aperture, hover;
uniform vec3 origin;
out vec3 flux;
`+loom+`
// Ten rising rows of fifteen seats. Each bank belongs to one of three people.
vec3 bench(float u,float v,float c){
 float a=(u-.5)*3.69;
 float f=v;
 float r=.34+.79*f;
 vec3 q=vec3(sin(a)*r,.51-.61*pow(f,1.42),-cos(a)*r+.25);
 q.xz=rot(.18+.145*sin(.21*t)+turn*.91)*q.xz;
 q.yz=rot(-.80+.12*sin(.19*t)+turn*.53)*q.yz;
 q.xy=rot(-.24+.27*turn)*q.xy;
 q.x*=-1.;
 return q;
}
// Culprit. One thin layer in the record turns aside. Every subsequent
// revolution inherits its change of course.
vec3 trace(float u,float v,float c){
 float k=floor(v*17.);
 float strand=fract(v*17.);
 float w=(k+u)/17.;
 float bend=exp(-sq((w-.502)*22.));
 float angle=u*TAU+.83+.14*k+.13*sin(t*.14);
 float y=(.5-w)*2.26+.14*sin(angle*2.-w*4.)+.2*bend*sin(angle);
 float r=.644+.16*cos(w*TAU+.5)+.068*cos(3.*angle+4.*w)+.038*sin(5.*angle+.13*t);
 r+=.28*bend;
 float lip=.28*(strand-1.);
 float shift=smoothstep(.45,.544,w);
 vec3 q=vec3((r+lip)*cos(angle),y-.055*strand,(r+lip)*sin(angle));
 q.x+=-.21+.32*shift+.49*bend+.105*sin(6.7*w);
 q.z+=.32*cos(w*5.)+.13*bend;
 q.y+=.055*c;
 q.xz=rot(-.32+.28*sin(.31*t)+turn*1.275)*q.xz;
 q.yz=rot(.38+.143*cos(.19*t)+turn*.46)*q.yz;
 q.xy=rot(-.37+.082*sin(t*.27)+turn*.48)*q.xy;
 return q;
}
// Twenty-eight leaves on one spine. The book can open, never write.
vec3 readOnly(float u,float v,float c){
 float bar=floor(v*28.);
 float x=(bar+.5)/28.*2.-1.;
 float a=sign(x)*(.36+1.174*abs(x));
 if(bar==14.)a=.36*sin(.59*t+turn)*(.86-.19*u);
 float r=.025+1.225*u;
 float y=c*1.44-.72;
 float ripple=.072*sin(3.14*u)*sin(4.*x+.19*t)+.11*u*u*sign(x);
 vec3 q=vec3(sin(a)*r+ripple,-cos(a)*r+.67+.21*u*u,y);
 float tilt=mix(.315+.13*sin(t*.16),.267,smoothstep(4.,4.32,p));
 q.xz=rot(tilt+turn*1.14)*q.xz;
 q.yz=rot(-.38+.12*sin(.2*t)-.172*smoothstep(4.,4.32,p)+.51*turn)*q.yz;
 q.xy=rot(-.135+turn*.42)*q.xy;
 return q;
}
vec3 council(float u,float v,float c){
 float a=TAU*u;
 float phase=(floor(v*280.)+c*.34)/280.*TAU;
 // One shared spine along the lower arc. Each team comes away from it
 // at a different inclination before returning to the ledger.
 float band=floor(v*8.);
 float spread=.29+.71*smoothstep(-.97,.35,cos(a-.55));
 phase=band*.7854+(phase-band*.7854)*.37;
 float b=phase+2.*a+t*.26;
 float r=.78+spread*(.33*cos(b)+.079*sin(2.*phase+a+t*.18));
 vec3 q=vec3(r*cos(a),r*sin(a),spread*(.48*sin(b)+.17*cos(3.*phase+a)));
 q.xz=rot(.38+.23*sin(.22*t)+1.16*turn)*q.xz;
 q.yz=rot(-.28+.47*turn)*q.yz;
 q.xy=rot(.34+.35*sin(t*.13)+turn*.46)*q.xy;
 return q;
}
vec3 shape(float u,float v,float c){
 if(kind==2.)return bench(u,v,c);
 if(kind==1.)return trace(u,v,c);
 if(kind==3.)return readOnly(u,v,c);
 return council(u,v,c);
}
void main(){
 // Each nine consecutive grains span every material. Even when all four
 // works share the frame, the book keeps its borders as well as its ink.
 int order=(gl_VertexID%9)*60000+gl_VertexID/9;
 uint id=uint(order);
 vec4 h=hash(id+322327u),g=hash(id+19631u);
 float u=h.x, v=h.y;
 bool line=order<116000;
 if(line){
   v=(floor(h.y*41.)+.5)/41.;
   if(kind==3.)v=(floor(h.y*28.)+.5)/28.;
   if(kind==1.)v=(floor(h.y*17.)+.991)/17.;
   g.w*=.1;
 }
 bool chair=kind==2.&&order<115000;
 bool inked=kind==3.&&order<244000;
 float rack=0., inkWeight=0.;
 if(kind==2.){
    float row=floor(h.y*10.);
    float seat=floor(h.x*15.);
    rack=floor(seat/5.);
    float aisle=(rack-1.)*.63;
    float span=(seat+1.13+aisle);
    float w=h.w;
    u=(span+(g.x-.5)*.275)/16.26;
    v=(row+.54+(g.z-.5)*.232)/10.;
    if(!chair){
       u=(span+(g.x-.5)*1.05)/16.26;
       v=(row+.83+.15*g.z)/10.;
       if(g.x<.16) v=(row+g.z)/10.;
       if(h.w>.84)v=h.y;
    }
 }
 if(kind==3.){
    v=(floor(h.y*28.)+.5)/28.;
    if(inked){
       float row=floor(g.x*27.);
       g.x=(row+.5+(g.z-.5)*.44)/27.;
       float column=floor(u*5.);
       vec4 signet=hash(uint(row+column*27.+floor(v*28.)*194.));
       u=(column+.1+h.z*(.23+.56*signet.x))/5.;
       inkWeight=.16+pow(signet.w,3.);
    }else {
       if(h.w<.18) u=.994;
       if(h.w>.78) g.x=step(.5,g.x);
       if(h.w>.60&&h.w<.78)u=(floor(h.z*5.)+.98)/5.;
    }
 }
 vec3 q=shape(u,v,g.x);
 // Surface caustics steepen near folds. Each thread catches the grazing light
 // independently, even when seen through others.
 float shade=.5+.5*sin(6.*q.x-2.1*q.y+q.z*4.+t*.26);
 float slit=pow(.5+.5*cos(3.*q.y+6.*q.z+.22*t),7.);
 float lambert=sq(sat(.52+.48*dot(q,vec3(-.6,-.9,-.3))));
 float flare=.03+(.07+.68*shade+.53*slit)*(.1+lambert);
 vec3 coat=mix(ice,vec3(1.,.93,.81),.3+.45*lambert);
 if(kind==2.){
   float k=rack;
   coat=mix(coat,gold,k==2.?.88:.05);
   flare*=.116+.627*step(.825,fract(v*10.));
 }else if(kind==1.){
   float k=floor(v*17.);
   float end=fract(v*17.);
   float caught=smoothstep(.914,.994,end);
   float folded=.1+.9*pow(.5+.5*cos(4.*PI*u+.193*k-.34*t),4.);
   flare=(.178+1.03*flare)*(.17+1.05*caught)*(.23+folded);
   coat=mix(ice,silver,.27+.55*end);
   if(k==8.){
      coat=mix(gold,vec3(1.,.37,.078),.3);
      flare=1.26*flare+1.14*caught+.35;
   }else if(k==7.||k==9.)coat=mix(coat,gold,.35);
 }else if(kind==3.){
   flare*=inked?.12+inkWeight*.65:.043;
   if(!inked&&(u>.99||g.x<.001||g.x>.999))flare+=.47;
   if(!inked&&h.w>.6&&h.w<.78)flare+=.046;
   coat=mix(ice,silver,.26);
   if(v<.04||v>.96||abs(v-.5)<.029){coat=mix(gold,silver,.18);flare*=2.9;}
   if(floor(v*28.)==14.)flare*=1.19;
 }else{
   coat=mix(vec3(1.,.83,.58),gold,.55-.48*shade);
   flare*=.9;
 }
 if(line){
   flare*=.72+.75*sq(sin(h.y*45.+t*.28));
   coat=mix(coat,silver,kind==4.?.24:.49);
 }else{
   flare*=.49+1.26*pow(h.z,8.);
 }
 if(chair){
   coat=mix(gold,silver,.1+.65*step(1.,rack));
   flare=.42*(.63+pow(.5+.5*cos(14.*u+1.1*t),6.));
 }
 float spark=pow(g.y,23.);
 float scatter=.002+.082*pow(g.w,10.);
 if(chair||inked)scatter*=.15;
 if(kind==2.&&!chair)q.y+=(.43+.11*sin(q.x*6.))*pow(h.w,6.);
 q+=scatter*(g.xyz-.5);
 float z=origin.z+aperture*q.z*.53;
 vec2 r=origin.xy+q.xy*aperture+mouse*q.z*.67;
 // Edges subtend a larger angle as they pass the eye. Preserve the surface
 // grain and its luminance, including when the centre has passed behind us.
 float nearField=1.-smoothstep(.32,1.,origin.z);
 float gain=mix(.79+.34/(z*z+.12),1.29,nearField);
 float hot=(.1+3.5*spark)*(.38+.62*sq(sin(g.x*13.+t*.46)));
 float pulse=1.+hover*.65+hover*.8*sin(6.*u+3.*t);
 flux=coat*flare*hot*energy*pulse*gain*(1.+nearField*(.32+.22*sq(sin(u*9.+kind))));
 float size=max(1.5,(1.06+.87*spark)*pixel);
 size*=mix(1.,1./max(.109,z),nearField);
 if(z<=.005){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;return;}
 weave(r,z,flux,size,uint(gl_VertexID),h,g,q);
 gl_PointSize=clamp(size,1.5,14.);
 gl_Position=project(r,z);
}`
export const sprout=`
uniform vec2 root,end;
uniform float growth,side,energy;
out vec3 flux;
void main(){
 vec4 h=hash(uint(gl_VertexID)+39819u);
 float u=fract(h.x+t*.093);
 float f=u*growth;
 vec2 k=mix(root,end,f);
 k.x+=-side*.082*sin(f*3.);
 k.y+=.035*sin(f*PI);
 vec2 dir=normalize(end-root);
 float spread=.003+.048*f*f;
 k+=vec2(-dir.y,dir.x)*(sin(f*9.+h.z*TAU+.33*t)+h.w-.5)*spread*(.07+h.y*h.y);
 flux=mix(gold,silver,h.y)*(.014+.33*pow(h.z,9.))*smoothstep(0.,.09,u)*energy*(1.-smoothstep(.3,1.,u));
 gl_Position=project(k,1.);
 gl_PointSize=max(1.3,(1.+h.w*1.5)*pixel);
}`
