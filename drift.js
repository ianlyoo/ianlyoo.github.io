// A shutter open for a fraction of a frame. Both ends are projections of
// the same grain at different depths. Far grains hang, the near ones pass.
export const drift=`
uniform float distanceFlown, speed;
out float rim;
out float edge;
out vec3 dust;
void main(){
 uint id=uint(gl_InstanceID);
 vec4 h=hash(id+278u),g=hash(id+471836u);
 float z=.024+fract(h.z-distanceFlown*.13)*4.;
 float a=h.y*TAU;
 float radius=.106+2.67*h.x;
 vec2 xy=vec2(cos(a),sin(a))*radius;
 float time=speed*(.013+.113*sq(g.y));
 float back=z+time;
 vec2 nearPoint=xy/z;
 vec2 farPoint=xy/back;
 vec2 parallax=normalize(vec2(-xy.y,xy.x))*.00032;
 vec2 norm=normalize(parallax);
 int k=gl_VertexID;
 float u=float(k==1||k==2||k==4);
 float x=k==2||k>=4?1.:-1.;
 vec2 centre=mix(farPoint,nearPoint,u);
 centre+=head+mouse*.22;
 float focus=length(centre-head);
 float width=(.00125+.00095*pow(g.z,6.))/max(.66,pixel);
 vec2 pos=centre+x*norm*width;
 float dim=smoothstep(.22,.68,z)*(1.-smoothstep(2.,4.,z));
 dim*=smoothstep(.07,.31,focus)*speed;
 rim=x;
 edge=u;
 float glint=.017+.337*pow(g.w,16.);
 dust=mix(ice,silver,g.x)*glint*dim;
 if(h.w>.76)dust=mix(gold,silver,h.y)*glint*.9*dim;
 gl_Position=project(pos,1.);
}`
export const shutter=`
in float rim;
in float edge;
in vec3 dust;
out vec4 color;
void main(){
 color=vec4(dust*bell(2.7*rim)*smoothstep(0.,.83,edge)*(1.-smoothstep(.89,1.,edge)),1.);
}`
