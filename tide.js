// A low, tracking view across the edge of a print.
// Draw strips back to front, so a ridge can eclipse the far side.
export const ground=`
layout(location=0) in vec2 bed;
uniform float opening, advance, shore;
out vec3 world;
out float grade;
out vec2 material;
void main(){
  float z=.22*exp2(bed.y*5.4);
  float x=bed.x*z*frame.x*1.12;
  float u=x+.51*cos(z*1.5+advance*.9)+.4*sin(advance)+mouse.x*2.;
  float v=z+advance;
  float erosion=.042*sin(u*2.2+v)+.028*sin(v*3.+.6*u+t*.27)+.012*cos(v*9.-u*8.+t*.31)+.006*cos(19.*v+14.*u)+.002*sin(42.*u+37.*v+t*.6);
  float a=.63*sin(2.4*u+v-.5)+.75*cos(1.68*v+u)+.48*cos(5.5*u+1.3*v+.08*t);
  float bank=1.-exp(-u*u*1.75);
  float fold=.39+.45*a+erosion*1.82;
  fold+=.44*exp(-1.6*sq(u+1.22))*opening;
  float h=fold*bank+erosion;
  float ridge=u+.35*sin(v+.4)+erosion*.45+.18*sin(3.*u+1.7*v);
  float knife=abs(.5-fract(11.*ridge));
  h+=.034*smoothstep(.17,.5,knife)*bank;
  h*=smoothstep(.26,1.7,z)*(.32+1.44*opening+.25*sin(p*3.));
  float height=shore*z+.20-h;
  world=vec3(x,h,z);
  grade=h;
  material=vec2(ridge,v);
  gl_Position=project(vec2(x,height),z);
}`
export const velvet=`
in vec3 world;
in float grade;
in vec2 material;
uniform float opening, tide, shore;
out vec4 color;
float noise(vec2 st) {
   vec3 p=fract(st.xyx*vec3(.1031,.1030,.0973));
   p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
}
void main(){
  vec3 n=normalize(cross(dFdx(world),dFdy(world)));
  if(n.y<0.)n=-n;
  float z=world.z;
  vec2 screen=vec2(world.x/z,shore+(.20-grade)/z);
  float farField=smoothstep(.51,6.3,z);
  vec3 eye=normalize(vec3(-world.x,.19-world.y,-z));
  float fresnel=pow(sat(1.-dot(eye,n)),3.);
  vec3 key=vec3(head.x*1.45,.12+max(0.,shore-head.y),1.45);
  vec3 l=key-world;
  float radius=length(l);
  float incidence=sat(dot(normalize(l),n));
  float shorelight=sat(dot(n,normalize(vec3(-.48,.41,.96))));
  float spec=pow(sat(dot(n,normalize(eye+normalize(l)))),23.);
  vec2 engraving=material*vec2(190.,23.);
  float edge=material.x*11.;
  float line=exp(-78.*sq(fract(edge)-.5));
  float comb=.32+.68*sq(cos(material.x*314.));
  float grain=noise(floor(engraving*6.));
  float spray=noise(floor(engraving*vec2(12.,15.)));
  float stipple=pow(grain,9.)*pow(spray,4.);
  float glitter=1.+stipple*14.;
  float veil=exp(-z*.35)*smoothstep(.24,.88,z);
  float crossLight=(.02+.91*incidence)*(.075+.29*fresnel+.42*spec)/(.245+radius*radius);
  float flicker=.69+.31*cos(.3*t+material.y*2.31+material.x*41.);
  float rim=(.18+.82*shorelight)*(.016+.31*fresnel)*(.3+.5*farField);
  float body=(.085+.59*line+.096*comb)*(.3+.7*grain);
  vec3 satin=mix(ice,silver,.58+.38*line);
  vec3 metal=mix(vec3(.62,.37,.13),vec3(1.,.83,.61),fresnel);
  vec3 c=(satin*crossLight+metal*rim*3.4)*body*glitter;
  c+=satin*spec*.14*grain/(.22+radius);
  c+=mix(metal,satin,.6)*farField*.013*sat(1.+grade);
  float dist=length(screen-head);
  vec3 smoke=.045*metal*exp(-abs(screen.y-.036)*11.)*smoothstep(2.5,8.,z);
  // A crest catches the source before the rest of the wall.
  float crest=smoothstep(.2,1.3,grade);
  float etch=pow(.5+.5*cos(142.*material.x+18.*sin(material.y*1.43)),22.);
  float traces=(.03+.32*line+.05*etch)*(.23+grain*.58);
  vec3 contour=mix(satin,metal,.57+.38*sin(8.*material.x+.11*t));
  c+=contour*(crest*.62+farField*.14)*traces*glitter*opening;
  float ink=frame.x<frame.y?1.-smoothstep(-.026,.071,screen.y/frame.y):1.-.68*smoothstep(.06,.46,screen.x* -cos(p*3.14159));
  ink=mix(ink,1.,1.-smoothstep(.125,.62,p));
  c=(c+smoke)*(1.+6.*exp(-9.*dist));
  color=vec4(c*tide*veil*flicker*ink,1.);
}`
export function groundGrid(gl){
 const nx=544,nz=352
 const samples=new Float32Array((nx+1)*(nz+1)*2),index=new Uint32Array(nx*nz*6)
 for(let j=0,k=0,q=0;j<=nz;j++){
   for(let i=0;i<=nx;i++){
     samples[k++]=i/nx-.5
     samples[k++]=1-j/nz
     if(i<nx&&j<nz){
       const a=j*(nx+1)+i,b=a+nx+1
       index[q++]=a;index[q++]=b;index[q++]=a+1
       index[q++]=b;index[q++]=b+1;index[q++]=a+1
     }
   }
 }
 const mesh=gl.createVertexArray()
 gl.bindVertexArray(mesh)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,samples,gl.STATIC_DRAW)
 gl.enableVertexAttribArray(0)
 gl.vertexAttribPointer(0,2,gl.FLOAT,false,8,0)
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,index,gl.STATIC_DRAW)
 gl.bindVertexArray(null)
 return {mesh,length:index.length}
}
