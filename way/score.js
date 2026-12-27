// Camera positions in units of the short side of the viewport.
export const handoff=.109
export const clamp=x=>Math.max(0,Math.min(1,x))
export function ease(a,b,x){
  const v=clamp((x-a)/(b-a))
  return v*v*(3-2*v)
}
export const mix=(a,b,x)=>a+(b-a)*x
// Every journey is laid out in the space itself. A row of its clip says where the light, the thing we leave and the thing we come to are seen from here.
const shine=[1,1.3,1.25,1.3,1.2],swing=[0,-.62,.5,-.55,.6]
export function seatOf(i,X,Y){
  const vertical=X<Y,R=Math.min(X,1.98),side=i%2?1:-1
  const at=vertical?[0,-.154*Y]:[side*R*.214,-.025]
  if(i===3)at[0]-=.017
  if(i===1)at[1]-=vertical?.016:.006
  return at
}
// A portrait board can be much shorter than the handset. Keep the relief inside the space above its title, even as the width approaches the height.
export const sizeOf=(i,X,Y)=>X<Y?[0,.281,.362,.266,.333][i]*Math.min(1,.464*Y):Math.min(.307,Math.min(X,1.98)*.203)*[0,.864,1.138,.816,1.117][i]
const work=(i,X,Y)=>({kind:i,side:i%2?1:-1,aperture:sizeOf(i,X,Y)})
export function follow(X,Y,p,row,moment,n,T){
  const vertical=X<Y,figures=[]
  // things keep their place in the world: how far they have moved in the clip is added to where they rest on this screen
  // `whole`: on the way the clouds hide them, but where we stop they have come out before the last of the dust
  const add=(i,x,y,depth,level,extra)=>{
    if(i<1||i>4||depth<=.05||level<=0)return
    const center=seatOf(i,X,Y),seat=seatOf(i,vertical?1:1.6,vertical?2.164:1)
    figures.push({...work(i,X,Y),origin:[(center[0]+x-seat[0])*depth,(center[1]+y-seat[1]*(vertical?Y/2.164:1))*depth,depth],energy:shine[i]*level/Math.pow(Math.max(1,depth),1.7),...extra})
  }
  add(n-1,row[23],row[24],row[25],row[33],{turn:-.8*swing[n-1]*(1-Math.min(1,row[25])),whole:1-ease(.2,1.6,moment)})
  if(n<5&&p>n-1)add(n,row[26],row[27],row[28],row[34],{turn:swing[n]*(1-ease(T-2.6,T,moment)),whole:ease(T-2.4,T-.4,moment)})
  return figures
}
// The way without its pictures: one thing sinks back into the dark, the next one comes out of it.
export function plain(X,Y,p){
  const i=Math.round(p),d=p-i,level=ease(-.42,-.1,d)*(1-ease(.1,.42,d)),depth=1+5*ease(.02,.5,Math.abs(d))
  if(i<1||i>4||level<=0)return []
  const [x,y]=seatOf(i,X,Y)
  return [{...work(i,X,Y),origin:[x*depth,y*depth,depth],turn:d,energy:shine[i]*level/depth,whole:1}]
}
// A screen of another shape sees less of the picture above and below. The picture is moved there, so that what a place lives from
// stays in sight: the star at the horizon, the lights, the pillars, the heart of the wheel. foot: where the links of the last place begin.
const heart={tall:[0,.86,.75,-.8,.87,.605],wide:[0,.223,0,0,.381,.355]}
export function lifted(X,Y,plate,zoom,foot,n,moment,T){
  const tall=X<Y,room=Math.max(0,plate[1]-Y)/2
  const at=i=>{
    const y=heart[tall?'tall':'wide'][i]*zoom
    return y&&Math.sign(y)*Math.min(room,Math.max(0,Math.abs(y)+.11-(tall&&i===5?Math.min(Y/2,foot):Y/2)))
  }
  return n?at(n-1)*(1-ease(.2,1.5,moment))+at(n)*(n===5?ease(9.2,12.4,moment):ease(T-2.4,T-.3,moment)):0
}
