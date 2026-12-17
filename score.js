// Camera positions in units of the short side of the viewport.
export const handoff=.109
export const clamp=x=>Math.max(0,Math.min(1,x))
export function ease(a,b,x){
  const v=clamp((x-a)/(b-a))
  return v*v*(3-2*v)
}
const mix=(a,b,x)=>a+(b-a)*x
const add=(a,b)=>a.map((x,i)=>x+b[i])
const blend=(a,b,x)=>a.map((v,i)=>mix(v,b[i],x))
function sample(keys,p){
  const i=Math.max(0,Math.min(keys.length-2,Math.floor(p))),x=p-i
  const a=keys[Math.max(0,i-1)],b=keys[i],c=keys[i+1],d=keys[Math.min(i+2,keys.length-1)]
  return b.map((v,j)=>v+.5*x*((c[j]-a[j])+x*((2*a[j]-5*v+4*c[j]-d[j])+x*(3*(v-c[j])+d[j]-a[j]))))
}
function node(path,u){
  const x=1-u
  return [0,1].map(i=>path.head[i]*x**3+3*path.tangent[i]*u*x*x+3*path.bend[i]*u*u*x+path.fork[i]*u**3)
}
// At each stop the wake banks clear of the relief and of its caption.
// Halfway, the light looks into the next space before the camera follows.
const trail=(R,Y,vertical)=>vertical?[
  [.21,.09*Y,-.05,.09*Y+.29,-.32,.32*Y,-.65,.31*Y],
  [.042,.025*Y,-.04,.18*Y,-.31,.35*Y,-.68,.61*Y],
  [-.209,-.341*Y,-.469,-.252*Y,-.46,-.05*Y,-.19,.23*Y],
  [.123,-.044*Y,.342,.12*Y,.22,.32*Y,-.26,.58*Y],
  [.239,-.344*Y,.518,-.245*Y,.464,-.032*Y,.12,.238*Y],
  [-.138,.009*Y,-.33,.081*Y,-.525,.33*Y,.29,.65*Y],
  [-.178,-.327*Y,-.432,-.27*Y,-.572,-.217*Y,-.643,.054*Y],
  [.026,-.083*Y,.083,.079*Y,.472,.326*Y,.49,.59*Y],
  [.32,-.283*Y,-.28,-.49*Y,-.88,.10*Y,.74,.084*Y]
]:[
  [.22*R,-.091,.22*R-.26,.199,-.32,.32,-.65*R,.31],
  [.048*R,-.042,-.118*R,.19,-.28*R,.36,-.61*R,.67],
  [.036*R,-.29,-.108*R,-.201,-.096*R,.378,.129*R,.613],
  [-.102*R,.024,.106*R,.138,.262*R,.298,.287*R,.602],
  [-.037*R,-.309,.117*R,-.187,.112*R,.394,-.205*R,.516],
  [.131*R,-.107,.019*R,.071,-.246*R,.157,-.533*R,.203],
  [.192*R,-.285,.047*R,-.279,-.087*R,-.169,-.047*R,.459],
  [-.063*R,-.037,-.007*R,.203,.289*R,.35,.357*R,.66],
  [-.112*R,-.286,-.49*R,-.52,-.629*R,.63,.4*R,.425]
]
// The leading point sweeps around the growing print, then signs the sentence.
// Controls for its wake are samples of that same stroke, a little behind it.
function stroke(f,origin,R,Y,vertical){
  const x=vertical?.92:Math.min(1.35,R), y=vertical?Math.min(Y*.76,1.55):1
  const keys=[origin,[-.015*x,-.155*y],[.157*x,-.213*y],[.267*x,-.037*y],
    [.195*x,.184*y],[-.034*x,.227*y],[-.181*x,.101*y],[-.144*x,-.071*y],
    [.012*x,-.067*y],[.118*x,.035*y],[.165*x,.123*y]]
  return sample(keys,clamp(f/.91)*10)
}
function reunion(i,q,vertical,R,Y){
  // A shallow inclined orbit. Projected sizes reflect the physical depth.
  const phase=(i-1)*Math.PI*.5-.73+(q-.386)*1.52
  const arc=phase+.135*Math.sin(phase*2.+.6)
  const z=1+.109*Math.cos(phase-.9)
  const wide=vertical?.319:R*.348
  const tall=vertical?.273*Y:.254
  const flung=(i===4?0:1-ease(.09,.318,q))
  const sweep=(1+.157*flung)*(1-.165*ease(.45,.73,q))
  const x=wide*Math.cos(arc)*sweep+(vertical?(i===3?-.022:i===2?.021:0):0)
  const y=tall*Math.sin(arc)*sweep+(vertical?(i===3?.042:i===2?-.046:0):0)
  const scale=(vertical?.159:.173)*[0,.856,1.,.919,1.07][i]
  return {at:[x*z,y*z,z],size:scale*(1-.65*flung)*(vertical&&i===2?.905:1),angle:.126*Math.sin(phase)+.47*(q-.436)}
}
// One travelling eye, in units of the distance from the eye to a work at rest.
// Each pair of neighbouring works is 5.1 units apart. The previous centre
// passes behind the eye before the midpoint. Neither geometry nor radiance
// is retired until its farthest edge has cleared the near plane.
const spacing=5.1
const rail=u=>1.45*ease(0,.612,u)+(spacing-1.45)*ease(.355,1,u)

export function score(X,Y,p,t,point,arrival){
  const vertical=X<Y, R=Math.min(X,1.98),q=Math.max(0,p-4)
  const close=ease(.785,.998,q)
  const recall=ease(.01,.30,q)
  const gather=ease(.28,.75,q)
  const idle=(Math.sin(.32*t)*.018-arrival*.451)*(1-recall)
  const k=sample(trail(R,Y,vertical),Math.min(8,p*2))
  let path={head:[k[0]+idle,k[1]-idle*.67],tangent:[k[2]-.42*arrival,k[3]+.26*arrival],bend:k.slice(4,6),fork:k.slice(6)}
  if(p>=1&&p<4){
    const slot=Math.floor(p),leg=p-slot
    const bank=(slot%2?-1:1)*ease(.0,.245,leg)*(1-ease(.245,.565,leg))
    path.head[0]+=bank*(vertical?.186:.113)
    path.tangent[0]+=bank*(vertical?.203:.14)
    path.bend[0]+=bank*.065
  }
  if(q>0){
    const at=f=>stroke(f,k.slice(0,2),R,Y,vertical)
    path.head=blend(add(at(q),[idle,-idle*.67]),point,close)
    path.tangent=blend(path.tangent,at(q-.07),ease(0,.153,q))
    path.bend=blend(path.bend,at(q-.15),ease(.04,.23,q))
    path.fork=blend(path.fork,at(q-.244),ease(.09,.32,q))
  }
  const root=node(path,vertical?.403:.512)
  const figures=[]
  for(let i=1;i<=4;i++){
    const v=p-i,side=i%2?1:-1
    const returning=q>0 && i!==4
    if((!returning&&(v<-.766||(i!==4&&v>.54)))||(returning&&q<=handoff)||q>.802)continue
    const leg=v<0?v+1:v
    const depth=1+(v<0?spacing:0)-rail(leg)
    if(q===0&&depth<-.44)continue
    const center=vertical?[0,-.154*Y]:[side*R*.214,-.025]
    if(i===3)center[0]-=.017
    if(i===1)center[1]-=vertical?.016:.006
    let aperture=vertical?[0,.281,.362,.266,.333][i]:Math.min(.307,R*.203)*[0,.864,1.138,.816,1.117][i]
    // A portrait board can be much shorter than the handset. Keep the relief
    // inside the space above its title, even as the width approaches the height.
    if(vertical)aperture*=Math.min(1,.464*Y)
    let origin=[...center,1],turn=0,energy=1,branch=1
    if(v>0&&q===0){
      // Graze the near flank. A portrait eye slips past to one side before
      // its forward motion catches the object. Depth takes it out of frame.
      const arc=ease(0,.387,v)
      const offset=(vertical?[0,.236,-.366,.328]:[0,.284,-.397,.357])[i]
      const bias=[0,.011,-.059,-.038][i]
      origin=[mix(center[0],offset,vertical?ease(.041,.385,v):arc),
              mix(center[1],bias,vertical?ease(0,.338,v):arc),depth]
      turn=arc*[0,.291,-.249,.256][i]
      branch=1-ease(0,.163,v)
    }else if(v<0){
      // An approaching sculpture is already complete on the far side of the
      // passage. Its apparent size changes as the very same camera draws near.
      const settle=ease(.50,1,leg)
      const vanishing=[path.head[0]+side*.093,path.head[1]+.113]
      const projected=blend(vanishing,center,settle)
      origin=[projected[0]*depth,projected[1]*depth,depth]
      turn=(1-settle)*[0,-.347,.174,-.265,.484][i]
      const distance=ease(i===1?.378:.234,i===1?.667:.49,leg)
      energy=distance/Math.pow(depth,1.89)
      branch=ease(.682,.96,leg)
    }
    const growth=ease(-.346,-.07,v)
    if(q>0){
      const body=reunion(i,q,vertical,R,Y)
      const pull=i===4?recall:1
      origin=blend(origin,body.at,pull)
      aperture=mix(aperture,body.size,pull)
      const edge=i===4?1:ease(handoff+.009*(i%3),.285+.014*(i%3),q)
      turn=mix(v*.92,body.angle+(1-edge)*side*.73,pull)
      energy=mix(1,edge*[0,.78,.883,1.24,.933][i],pull)
    }
    figures.push({kind:i,turn,side,origin,energy,aperture,root,end:center,growth,branch,far:v<0})
  }
  const speed=Math.sin(Math.PI*p)**2*(1-ease(3.70,4,p))
  return {...path,root,figures,finish:close,recall,gather,speed}
}
