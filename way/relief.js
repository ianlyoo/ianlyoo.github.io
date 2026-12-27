import {engraving} from '../weaving.js'
import {film} from './heavens.js'
import {strike} from './merge.js'
// Each instance is a segment on a contour of the same invented whorl.
// The contour carries a narrow hanging veil and grains at the cut edge.
const relief=film+engraving+`
layout(location=0) in vec4 from;
layout(location=1) in vec4 to;
uniform float light, stand, beat;
uniform vec4 lamp;
out vec2 line;
out vec3 radiance;
out float width;
void main(){
 int i=gl_VertexID;
 vec4 seed=hash(uint(gl_InstanceID));
 #ifdef FLAKES
 vec4 s=hash(uint(gl_InstanceID*23+i));
 float a=s.x, h=-.013*pow(s.y,5.);
 #else
 float a=float(i==1||i==2||i==4);
 float h=float(i==2||i>=4);
 #endif
 vec4 st=mix(from,to,a);
 vec2 uv=st.xy;
 float u=st.z, v=st.w;
 float phase=uv.x*7.+uv.y*2.+t*.18;
 float grain=sin(u*17.+t*.18)+cos(13.*uv.y+uv.x*7.+t*.26);
 float radius=length(uv*vec2(1.22,1.0)+vec2(.08,.025));
 float cut=1.-smoothstep(.72,1.,radius+.04*grain+.11*v);
 #ifdef FLAKES
 st.xy+=(s.yz-.5)*(.003+.068*pow(s.z,8.));
 #endif
 vec3 mark=etch(st,h);
 float depth=mark.z;
 vec2 xy=mark.xy;
 vec2 pos=xy/max(.01,depth);
 gl_Position=project(xy,depth);
 float focal=smoothstep(.11,.6,depth);
 float r=length(vec3(pos-head,lamp.z-stand*depth));
 float rim=.2+.8*sq(.5+.5*cos(u*37.+v*12.));
 float shade=.35+.65*sin(uv.y*3.+uv.x*2.+t*.2);
 float stripe=pow(.5+.5*sin(uv.y*10.-uv.x*6.-t*.27+v*.6),8.);
 float flux=.017+(.2+.04*cos(phase))*stripe+(3.1-2.65*smoothstep(1.2,1.6,pose.z))*exp(-r*6.4)+.05*sq(shade);
 vec3 ink=mix(vec3(.52,.64,.75),vec3(1.,.76,.47),v*.88+.08);
 float base=mix(flux,flux*.5+.066,finish)*(.14+v*v)*cut*focal*light;
 base*=past(pos,WORK);
 float rise=1.;
 if(beat>0.){
   // the wave of the strike runs outwards and leaves the ridges behind it, glowing at first
   float settled=beat-${strike}-.50*length((xy-pose.xy*depth-mouse*(depth-.55))/pose.z);
   base*=smoothstep(-.02,.10,settled)*(1.+4.5*exp(-max(0.,settled)*2.6));
   ink=mix(ink,vec3(1.,.83,.60),.75*exp(-max(0.,settled)*1.9));
   rise=smoothstep(.2,1.9,settled);
 }
 #ifdef FLAKES
 gl_PointSize=max(1.3,pixel*(.78+1.75*pow(s.w,3.)));
 radiance=ink*base*(.21+.79*rise)*(1.-.81*finish)*(.13+3.*pow(s.w,12.))*rim;
 #else
 vec2 dir=normalize(to.xy-from.xy);
 float glint=pow(abs(dot(dir,vec2(.60,.8))),5.);
 radiance=ink*base*(.21+.35*rim+glint);
 line=vec2(mix(from.z,to.z,a),h);
 width=v;
 #endif
}`
export const foil=relief
export const fleck='#define FLAKES\n'+relief
export const edgeFragment=`
in vec3 radiance;
in vec2 line;
in float width;
out vec4 color;
void main(){
 float h=line.y;
 float edge=1.-smoothstep(.0,.018+fwidth(h),h);
 float veins=pow(.5+.5*sin(line.x*751.),12.)*(1.-smoothstep(.001,.02,fwidth(line.x)));
 float face=(1.-.75*finish)*(.035+.037*width+.038*veins)*sq(1.-h);
 color=vec4(radiance*(edge*(1.+finish*.97)+face),1.);
}`
