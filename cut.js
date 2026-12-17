// Fly between the raised cuts of a print. Each instance has a position along
// the road. It grows past the camera and is born again beyond the far plane.
// Back-to-front drawing lets the black flank eclipse the next engraved edge.
export const facets=1536, strips=6
export const strata=`
uniform float distanceAlong, cover, crossing;
uniform vec2 focus;
out vec3 normal;
out vec3 plane;
out vec3 tint;
out float alpha;
out vec2 incise;
const float count=13.;
vec3 profile(float a,float x,float id,float z,vec4 h,vec4 g,out vec3 along){
 float th=a+TAU*h.x;
 float weight=.6+.4*cos(th*3.+h.z*5.);
 float noise=.066*sin(3.*th+g.x*3.)+.023*sin(5.*th+2.)+.016*cos(10.*th+g.y)+.005*sin(31.*th+g.x*5.);
 float lift=.075*sin(9.*th+g.z)+.15*cos(3.*th+g.y*2.);
 float curve=.05+.28*sin(.74*id)+.42*(h.x-.5);
 float cant=.38+.46*cos(.65*id+.2)+.29*sin(id*1.1)+.064*distanceAlong;
 float width=(.59+.45*g.y)*(1.+crossing*.94);
 float height=(2.86+1.46*h.z)*(1.-(.48+.22*cos(id*.71))*crossing);
 // The trace leads through a tall cleft. The next crossing opens onto
 // the horizon. The last follows thin leaves twisting along their spine.
 float cleft=smoothstep(.82,1.27,p)*(1.-smoothstep(1.74,2.04,p));
 float arc=smoothstep(1.94,2.24,p)*(1.-smoothstep(2.69,3.02,p));
 float leaf=smoothstep(2.91,3.31,p)*(1.-smoothstep(3.72,4.,p));
 height+=cleft*.97-arc*.4+leaf*.36;
 cant=mix(cant,.23+.235*cos(id*.51)-.28*cleft,cleft*.97);
 cant=mix(cant,1.42+.43*cos(id*.53),arc);
 cant+=leaf*(1.61+.34*id-.32*distanceAlong);
 width*=1.-.21*cleft-.16*leaf;
 float r=width*(1.+noise+.0017*sin(73.*th)+.0013*cos(36.*th));
 float s=sin(a),c=cos(a);
 float edge=c+.34*sin(th)*s+curve*s*s-.19*sin(a*2.);
 vec2 xy=r*vec2(edge,s*height);
 xy+=vec2((g.y-.5)*.36+(g.w-.5)*.21,z*.015+(g.z-.5)*.45);
 vec2 unit=normalize(xy);
 xy+=x*unit*(1.74+.48*weight);
 xy.x+=cleft*.31*sin(xy.y*1.78+id*.39);
 xy.y+=leaf*.37*cos(xy.x*.89+id*.76);
 xy=rot(cant)*xy;
 float depth=z+.21*s+.11*c+lift+.28*x;
 along=vec3(rot(cant)*unit*(1.74+.48*weight),.28);
 return vec3(xy,depth);
}

void main(){
 float k=floor(float(gl_VertexID)*.5);
 float x=float(gl_InstanceID%${strips}+gl_VertexID%2)/${strips}.;
 float a=k*(TAU/${facets}.);
 float rank=count-1.-float(gl_InstanceID/${strips});
 float id=floor(distanceAlong)+rank;
 float z=rank+1.-fract(distanceAlong);
 vec4 h=hash(uint(id)+337u),g=hash(uint(id)+17130u);
 float th=a+TAU*h.x;
 float weight=.6+.4*cos(th*3.+h.z*5.);
 vec3 along,unused;
 vec3 at=profile(a,x,id,z,h,g,along);
 // One continuous frame across the incised surface, including its seam.
 vec3 pre=profile(a-.001,x,id,z,h,g,unused);
 vec3 post=profile(a+.001,x,id,z,h,g,unused);
 normal=normalize(cross(post-pre,along));
 float depth=at.z;
 float farPlane=smoothstep(.15,1.6,z)*(1.-smoothstep(7.8,12.5,z));
 vec2 offset=focus+mouse*.8;
 vec2 proj=at.xy+offset*max(0.,depth-.86);
 gl_Position=project(proj,max(depth,.03));
 plane=vec3(th,z,h.y);
 tint=mix(vec3(.46,.62,.86),vec3(1.,.78,.53),.11+.8*g.w);
 alpha=farPlane*cover;
 incise=vec2(x,weight);
}`
export const nacre=`
in vec3 normal;
in vec3 plane;
in vec3 tint;
in float alpha;
in vec2 incise;
uniform float crossing;
out vec4 color;
float speck(vec2 q){
 vec3 v=fract(vec3(q.xyx)*vec3(.103,.097,.109));
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
void main(){
 float v=incise.x;
 float z=plane.y;
 float a=plane.x;
 float g=plane.z;
 vec3 n=normalize(normal);
 float rim=.18+.82*sqrt(abs(n.x));
 float grain=speck(floor(vec2(a*5817.,v*2800.)));
 float hollow=pow(.5+.5*sin(3.*a+5.*g),2.);
 float steppe=(.024*sin(12.*a)+.033*cos(8.*a)+.036*sin(18.*a))*smoothstep(0.,.12,v);
 float cut=1.26*log(1.+13.*max(0.,v+steppe*.26));
 float phase=cut*(12.+.48*sin(4.*a+g))+.032*sin(22.*a)+.011*sin(89.*a);
 float edge=1.-smoothstep(0.,.0012+fwidth(v),v);
 float trough=abs(fract(phase+.5)-.5);
 float width=min(.45,fwidth(phase));
 float lines=(1.-smoothstep(.00,.04+width,trough))*.046*(1.-smoothstep(.12,.5,width));
 float dry=pow(.5+.5*cos(2.2*phase+g*4.),8.);
 float facets=.12+.88*hollow;
 float beam=pow(.5+.5*cos(a*4.+5.*g+.07*t),10.);
 float polish=.016+.19*exp(-9.6*v);
 float wash=(polish*.22+lines*(.25+.88*dry)+.011*dry)*exp(-3.1*v);
 float fibre=pow(.5+.5*cos(106.*cut+.39*sin(27.*a)+3.*sin(14.*a)),12.);
 float silk=(.13+.87*fibre)*(1.-smoothstep(.02,.44,v))*(.42+.56*grain);
 // The closest surfaces resolve into individual engraved hairlines.
 float lineside=2.*sin(4.*a+plane.z)+.9*cos(9.*a)+.23*sin(21.*a+g);
 float phi=75.*v+.36*lineside*smoothstep(.03,.2,v)+1.1*cut;
 float hatching=abs(fract(phi+.5)-.5);
 float scratch=1.-smoothstep(.003,.028+min(.35,fwidth(phi)),hatching);
 float contrast=pow(.5+.5*sin(a*12.+cut+g*14.+.001*t),4.);
 float reflect=scratch*(1.-smoothstep(.095,.41,fwidth(phi)))*contrast;
 float score=reflect*exp(-v*4.4)*(.043+.61*dry);
 float metal=(wash+.059*silk+.36*edge+score)*facets*rim;
 float opening=smoothstep(.96,1.31,p)*(1.-smoothstep(1.71,2.,p));
 float shelf=smoothstep(2.74,3.19,p)*(1.-smoothstep(3.79,4.,p));
 metal*=1.+.285*opening+.216*shelf;
 float grit=grain*.48+.36+pow(grain,33.)*3.;
 float farSide=.45+.55*smoothstep(.5,5.4,z);
 vec3 shade=mix(tint,silver,.21+.5*beam);
 vec3 radiance=shade*metal*grit*farSide*(.3+beam*4.)*(.34+1.25*incise.y);
 float backlight=exp(-v*10.)*pow(.5+.5*sin(a*3.+g*4.),5.);
 radiance+=tint*backlight*.033*farSide;
 // Separate light at the lip from the shadow it casts on deeper folds.
 // The penumbra widens in the distance as the engraving goes out of focus.
 float softness=mix(.008,.065,smoothstep(1.,8.,z));
 float shadeIn=smoothstep(0.,softness,v);
 float body=(1.-smoothstep(.34,1.,v))*(1.-.38*crossing);
 float dark=alpha*body*mix(.08,1.,shadeIn);
 float transition=mix(.0003,.022,smoothstep(2.2,6.,z));
 float contour=smoothstep(0.,max(transition,fwidth(v)*1.3),v);
 color=vec4(radiance*alpha*body*contour,dark);
}`
