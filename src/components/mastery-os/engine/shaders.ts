// All four materials share one procedural "studio": a warm key light, a cool
// strip and a rim, evaluated in GLSL from the reflection vector. That replaces
// an environment texture (no download, no PMREM pass) and is what makes the
// glass and the copper look lit by the same room.
const STUDIO = /* glsl */ `
vec3 studio(vec3 d){
  vec3 c = mix(vec3(.02,.055,.10), vec3(.075,.17,.29), smoothstep(-.7,.95,d.y));
  float key = smoothstep(.74,.95,dot(d,normalize(vec3(-.55,.72,.42))));
  float strip = smoothstep(.2,.03,abs(d.x-.66)) * smoothstep(-.65,.05,d.y) * smoothstep(.98,.5,d.y);
  float rim = smoothstep(.45,1.,-d.z) * smoothstep(-.2,.6,d.y);
  float floorL = smoothstep(.55,1.,-d.y);
  return c + key*vec3(1.25,.98,.86) + strip*vec3(.56,.66,.82) + rim*vec3(.85,.48,.32)*.75 + floorL*vec3(.34,.16,.09);
}`

export const glass = {
  vertex: /* glsl */ `
    attribute float aFold; varying float vFold; varying vec3 vN, vV, vP;
    void main(){ vFold=aFold; vP=position; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
  fragment: /* glsl */ `
    precision highp float; varying float vFold; varying vec3 vN, vV, vP;
    uniform float uOpacity,uWave,uWarm,uBack,uAwake;
    ${STUDIO}
    void main(){
      vec3 N=normalize(vN); if(uBack>.5) N=-N; vec3 V=normalize(vV);
      float nv=abs(dot(N,V)), F=pow(1.-nv,2.6);
      vec3 refl=studio(reflect(-V,N));
      // dispersion: each channel bends a little differently on its way through
      vec3 thru=vec3(studio(refract(-V,N,.70)).r,studio(refract(-V,N,.68)).g,studio(refract(-V,N,.655)).b);
      float valley=1.-smoothstep(.12,.72,vFold);
      vec3 copper=vec3(.76,.36,.21);
      vec3 col=thru*.62 + refl*(.36+F*1.05);
      col+=vec3(.50,.60,.76)*pow(1.-nv,3.)*.8;                 // cool edge of the glass
      col+=copper*valley*(.30+.42*uAwake)*(1.-F*.6);              // warmth held in the folds
      float d=length(vP-vec3(-.25,-.75,.15)), w=exp(-pow((d-uWave*2.7)/.17,2.))*step(.001,uWave)*(1.-uWave);
      col+=mix(vec3(.62,.72,.88),vec3(1.,.62,.44),uWarm)*w*(.55+valley);
      float a=clamp(.20+F*.62+dot(refl,vec3(.22))+valley*.16+w*.4,0.,.94);
      if(uBack>.5){ col*=.34; a*=.42; }
      gl_FragColor=vec4(col*a,a)*uOpacity;
    }`,
}

export const wire = {
  vertex: /* glsl */ `
    attribute float aT,aPath; uniform float uAct[18]; varying float vT,vPh,vAct; varying vec3 vN,vV;
    void main(){ vT=aT; vPh=fract(aPath*.618); int k=int(aPath+.5); vAct=k<18?uAct[k]:0.; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
  fragment: /* glsl */ `
    precision highp float; varying float vT,vPh,vAct; varying vec3 vN,vV; uniform float uTime,uOpacity,uGrow;
    ${STUDIO}
    float pulse(float head,float w){ float d=vT-head; return exp(-d*d/(w*w))+.45*smoothstep(-.22,0.,d)*step(d,0.); }
    void main(){
      if(vT>uGrow) discard;
      vec3 N=normalize(vN),V=normalize(vV);
      vec3 col=studio(reflect(-V,N))*vec3(1.2,.66,.46)+vec3(.26,.12,.07);
      float idle=pulse(fract(uTime*.13+vPh)*1.5-.2,.03)*.55;
      float busy=(pulse(fract(uTime*.62+vPh)*1.4-.2,.04)+pulse(fract(uTime*.62+vPh+.5)*1.4-.2,.04))*vAct;
      col+=vec3(1.,.62,.46)*idle+vec3(1.,.76,.64)*busy*1.5+vec3(.62,.28,.16)*vAct*.5;
      gl_FragColor=vec4(col,1.)*uOpacity;
    }`,
}

export const bead = {
  vertex: /* glsl */ `
    attribute float aOn,aTeam; varying float vOn,vTeam; varying vec3 vN,vV;
    void main(){ vOn=aOn; vTeam=aTeam; vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.); vN=normalize(normalMatrix*mat3(instanceMatrix)*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
  fragment: /* glsl */ `
    precision highp float; varying float vOn,vTeam; varying vec3 vN,vV;
    ${STUDIO}
    void main(){
      vec3 N=normalize(vN),V=normalize(vV); float F=pow(1.-abs(dot(N,V)),2.);
      vec3 team=vTeam<.5?vec3(.93,.68,.57):vTeam<1.5?vec3(.76,.36,.21):vec3(.62,.69,.81);
      vec3 col=studio(reflect(-V,N))*team*1.25+team*(.20+F*.35)+team*vOn*.75;
      gl_FragColor=vec4(col,1.);
    }`,
}

export const halo = {
  vertex: /* glsl */ `
    attribute float aOn,aTeam,aSize; varying float vOn,vTeam; uniform float uPx;
    void main(){ vOn=aOn; vTeam=aTeam; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=aSize*(1.+aOn*.35)*uPx/-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragment: /* glsl */ `
    precision highp float; varying float vOn,vTeam;
    void main(){
      float r=length(gl_PointCoord-.5)*2.; if(r>1.) discard;
      vec3 team=vTeam<.5?vec3(.93,.68,.57):vTeam<1.5?vec3(.85,.48,.32):vec3(.62,.69,.81);
      float glow=pow(1.-r,2.6)*(.20+vOn*.75), ring=smoothstep(.05,.0,abs(r-.62))*(.30+vOn*.6);
      vec3 c=team*(glow+ring); gl_FragColor=vec4(c,max(c.r,max(c.g,c.b)));
    }`,
}

export const dust = {
  vertex: /* glsl */ `
    attribute vec3 aA,aB; attribute vec4 aSeed; varying float vS,vA; uniform float uMix,uTime,uPx,uSize,uFlow;
    void main(){
      float m=smoothstep(aSeed.x*.38,.62+aSeed.x*.38,uMix);
      vec3 p=mix(aA,aB,m); float mid=sin(m*3.14159);
      p+=mid*vec3(sin(aSeed.y*30.+p.y*2.2),cos(aSeed.z*30.+p.x*2.),sin(aSeed.w*30.+p.x*1.7))*.26;
      p+=.007*sin(uTime*(.5+aSeed.y)+aSeed.xyz*40.);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      // uFlow: in Level 1 a bright front runs along the signal
      float front=exp(-pow((p.x-(fract(uTime*.16)*6.-3.))/.35,2.))*uFlow;
      vS=aSeed.z; vA=(.5+.5*aSeed.w)*(.75+.25*sin(uTime*1.3+aSeed.y*40.))+front;
      gl_PointSize=max(1.,uSize*(.55+aSeed.w*.75+front*.8)*uPx/-mv.z); gl_Position=projectionMatrix*mv;
    }`,
  fragment: /* glsl */ `
    precision mediump float; varying float vS,vA; uniform float uOpacity;
    void main(){
      float r=length(gl_PointCoord-.5)*2.; if(r>1.) discard;
      vec3 c=vS<.6?vec3(.88,.50,.34):vS<.92?vec3(.95,.70,.59):vec3(.70,.77,.90);
      c*=pow(1.-r,1.4)*vA*uOpacity; gl_FragColor=vec4(c,max(c.r,max(c.g,c.b)));
    }`,
}
