// All four materials share one procedural "studio": a warm key light, a cool
// strip and a rim, evaluated in GLSL from the reflection vector. That replaces
// an environment texture (no download, no PMREM pass) and is what makes the
// glass and the copper look lit by the same room.
const STUDIO = /* glsl */ `
vec3 studio(vec3 d){
  vec3 c = mix(vec3(.012,.036,.072), vec3(.06,.14,.25), smoothstep(-.7,.95,d.y));
  // key: a real softbox, so highlights have the straight edges of a window
  vec3 K=normalize(vec3(-.55,.68,.48)), X=normalize(cross(vec3(0.,1.,0.),K)), Y=cross(K,X);
  float k=dot(d,K); vec2 q=vec2(dot(d,X),dot(d,Y))/max(k,.001);
  float key=step(.001,k)*smoothstep(.40,.30,abs(q.x))*smoothstep(.62,.50,abs(q.y));
  float strip = smoothstep(.13,.04,abs(d.x-.70)) * smoothstep(-.65,-.1,d.y) * smoothstep(.95,.6,d.y);
  float rim = smoothstep(.35,1.,-d.z) * smoothstep(-.4,.5,d.y+d.x*.35);
  float floorL = smoothstep(.55,1.,-d.y);
  return c + key*vec3(1.45,1.16,1.02) + strip*vec3(.62,.74,.94) + rim*vec3(.92,.50,.33)*.85 + floorL*vec3(.36,.17,.10);
}`

// The glass brain. On capable devices everything inside it (its own far wall,
// the pathways, the particles) is first drawn to a texture, and the near wall
// bends that picture per colour channel: true screen-space refraction, not a
// tint. Without the texture (uRefr = 0) it falls back to the studio alone.
export const glass = {
  vertex: /* glsl */ `
    attribute float aFold; varying float vFold,vLight; varying vec3 vN,vV,vP,vS;
    uniform vec3 uPort[18]; uniform float uAct[18],uTime,uAwake;
    void main(){
      vFold=aFold; vP=position; vec4 mv=modelViewMatrix*vec4(position,1.);
      vN=normalize(normalMatrix*normal); vS=normalize(normalMatrix*normalize(position*vec3(1.1,1.5,1.))); vV=normalize(-mv.xyz);
      // light that lives inside: one source under every working Employee's port, two that wander
      float l=0.; for(int i=0;i<18;i++){ vec3 d=position-uPort[i]; l+=uAct[i]*exp(-dot(d,d)*7.); }
      vec3 a=position-vec3(sin(uTime*.31)*.5,.12+cos(uTime*.23)*.26,cos(uTime*.27)*.42), b=position-vec3(cos(uTime*.19)*.55,-.1+sin(uTime*.29)*.2,sin(uTime*.37)*.45);
      vLight=l*.9+(exp(-dot(a,a)*3.2)+exp(-dot(b,b)*3.8)*.8)*(.34+.4*uAwake);
      gl_Position=projectionMatrix*mv; }`,
  fragment: /* glsl */ `
    precision highp float; varying float vFold,vLight; varying vec3 vN,vV,vP,vS;
    uniform float uOpacity,uWave,uWarm,uBack,uAwake,uRefr; uniform sampler2D tInner; uniform vec2 uRes;
    ${STUDIO}
    void main(){
      // the folds are shallow relief on one thick lens: calm their normals towards the lens
      vec3 N=normalize(mix(normalize(vN),normalize(vS),.26)); if(uBack>.5) N=-N; vec3 V=normalize(vV);
      float nv=abs(dot(N,V)), F=pow(1.-nv,3.), edge=pow(1.-abs(dot(normalize(vS),V)),2.4);
      vec3 refl=studio(reflect(-V,N));
      vec3 far=vec3(studio(refract(-V,N,.69)).r,studio(refract(-V,N,.68)).g,studio(refract(-V,N,.668)).b);
      float valley=1.-smoothstep(.10,.66,vFold);
      vec3 copper=vec3(.80,.38,.22);
      vec3 col;
      float a;
      if(uRefr>.5&&uBack<.5){
        vec2 uv=gl_FragCoord.xy/uRes, o=-N.xy*(.030+.055*(1.-nv));
        vec3 thru=vec3(texture2D(tInner,uv+o*.94).r,texture2D(tInner,uv+o).g,texture2D(tInner,uv+o*1.07).b);
        // thick glass keeps the blue: absorption is strongest where the lens is deepest
        thru=min(thru,vec3(.95,.86,.84)); // no single hot pixel may split into a rainbow
        vec3 body=mix(vec3(.020,.055,.105),vec3(.05,.12,.21),1.-nv);
        col=body+thru*vec3(.80,.84,.92)+far*.10+refl*(.10+F*.95);
        a=clamp(.66+F*.4+dot(refl,vec3(.2)),0.,.97);
      } else {
        col=far*.5+refl*(.26+F*1.05);
        a=clamp(.22+F*.62+dot(refl,vec3(.22))+valley*.14,0.,.94);
      }
      col+=vec3(.46,.58,.78)*edge*max(0.,.35-N.x)*.95;            // cool rim, camera left
      col+=vec3(.95,.50,.32)*edge*max(0.,.10+N.x*.9-N.y*.25)*.75; // copper rim, camera right
      col+=copper*valley*(.05+.12*uAwake)*(1.-F*.6);               // warmth held in the folds
      col+=mix(copper,vec3(1.,.72,.56),clamp(vLight*.6,0.,1.))*vLight*(.10+valley*.62);
      float d=length(vP-vec3(-.25,-.75,.15)), w=exp(-pow((d-uWave*2.7)/.17,2.))*step(.001,uWave)*(1.-uWave);
      col+=mix(vec3(.62,.72,.88),vec3(1.,.62,.44),uWarm)*w*(.55+valley);
      a=clamp(a+w*.4+vLight*.12,0.,.97);
      if(uBack>.5){ col*=.36; a*=.5; }
      gl_FragColor=vec4(col*a,a)*uOpacity;
    }`,
}

export const wire = {
  vertex: /* glsl */ `
    attribute float aT,aPath; uniform float uAct[18]; varying float vT,vPh,vAct; varying vec3 vN,vV;
    void main(){ vT=aT; vPh=fract(aPath*.618); int k=int(aPath+.5); vAct=k<18?uAct[k]:0.; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
  fragment: /* glsl */ `
    precision highp float; varying float vT,vPh,vAct; varying vec3 vN,vV; uniform float uTime,uOpacity,uGrow,uGlow;
    ${STUDIO}
    float pulse(float head,float w){ float d=vT-head; return exp(-d*d/(w*w))+.45*smoothstep(-.22,0.,d)*step(d,0.); }
    void main(){
      if(vT>uGrow) discard;
      vec3 N=normalize(vN),V=normalize(vV);
      vec3 col=studio(reflect(-V,N))*vec3(1.2,.66,.46)+vec3(.26,.12,.07);
      float idle=pulse(fract(uTime*.13+vPh)*1.5-.2,.03)*.55;
      float busy=(pulse(fract(uTime*.62+vPh)*1.4-.2,.04)+pulse(fract(uTime*.62+vPh+.5)*1.4-.2,.04))*vAct;
      vec3 hot=vec3(1.,.58,.40)*idle*1.15+vec3(1.,.74,.60)*busy*1.6+vec3(.70,.32,.18)*vAct*.55;
      gl_FragColor=uGlow>.5?vec4(hot,1.)*uOpacity:vec4(col+hot,1.)*uOpacity;
    }`,
}

export const bead = {
  vertex: /* glsl */ `
    attribute float aOn,aTeam; varying float vOn,vTeam; varying vec3 vN,vV;
    void main(){ vOn=aOn; vTeam=aTeam; vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.); vN=normalize(normalMatrix*mat3(instanceMatrix)*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
  fragment: /* glsl */ `
    precision highp float; varying float vOn,vTeam; varying vec3 vN,vV; uniform float uGlow;
    ${STUDIO}
    void main(){
      vec3 N=normalize(vN),V=normalize(vV); float F=pow(1.-abs(dot(N,V)),2.);
      vec3 team=vTeam<.5?vec3(.93,.68,.57):vTeam<1.5?vec3(.76,.36,.21):vTeam<2.5?vec3(.62,.69,.81):vec3(.96,.9,.82);
      vec3 col=studio(reflect(-V,N))*team*1.3+team*(.16+F*.45)+mix(team,vec3(1.,.72,.56),.5)*vOn*.62;
      gl_FragColor=uGlow>.5?vec4(team*vec3(1.,.8,.7)*vOn*.8,1.):vec4(col,1.);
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
      vec3 team=vTeam<.5?vec3(.93,.68,.57):vTeam<1.5?vec3(.85,.48,.32):vTeam<2.5?vec3(.62,.69,.81):vec3(.96,.9,.82);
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

/** A live cable between two points, bent in the vertex shader so its ends can move every frame. */
export const link = {
  vertex: /* glsl */ `
    attribute float aI,aT,aQ; uniform vec3 uFrom[21],uTo[21]; uniform float uOn[21],uThick; varying float vT,vOn,vPh; varying vec3 vN,vV;
    void main(){
      int k=int(aI+.5); vec3 A=uFrom[k],B=uTo[k]; float d=distance(A,B);
      vec3 C1=A+vec3(0.,-d*.42,.12), C2=B+vec3(0.,d*.42,.12); float t=aT,s=1.-t;
      vec3 p=s*s*s*A+3.*s*s*t*C1+3.*s*t*t*C2+t*t*t*B;
      vec3 T=normalize(3.*s*s*(C1-A)+6.*s*t*(C2-C1)+3.*t*t*(B-C2)+1e-5), n=normalize(cross(T,vec3(0.,0.,1.))+1e-5), b=cross(T,n);
      vec3 r=n*cos(aQ)+b*sin(aQ); vT=t; vOn=uOn[k]; vPh=fract(aI*.37);
      vec4 mv=modelViewMatrix*vec4(p+r*uThick*step(.001,vOn),1.); vN=normalize(normalMatrix*r); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
  fragment: /* glsl */ `
    precision highp float; varying float vT,vOn,vPh; varying vec3 vN,vV; uniform float uTime,uGlow;
    ${STUDIO}
    void main(){
      if(vOn<.01) discard;
      vec3 col=studio(reflect(-normalize(vV),normalize(vN)))*vec3(1.2,.66,.46)+vec3(.26,.12,.07);
      float run=max(0.,vOn-.3)/.7, d=vT-(fract(uTime*.55+vPh)*1.5-.2);
      vec3 hot=vec3(1.,.72,.58)*(exp(-d*d/.004)+.5*smoothstep(-.34,0.,d)*step(d,0.))*run*1.7;
      float a=min(1.,vOn*2.);
      gl_FragColor=uGlow>.5?vec4(hot*a,a):vec4((col*(.55+.45*run)+hot)*a,a);
    }`,
}

/** Drawn line-work and panes: what the particles of Levels 4 to 7 settle onto. */
export const line = {
  vertex: /* glsl */ `varying float vZ; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vZ=position.z; gl_Position=projectionMatrix*mv; }`,
  fragment: /* glsl */ `precision mediump float; varying float vZ; uniform float uO; void main(){ float a=uO*(vZ<-.2?.22:.62); gl_FragColor=vec4(vec3(.93,.66,.54)*a,a); }`,
}
export const pane = {
  vertex: /* glsl */ `attribute float aShade; varying float vS,vY; void main(){ vS=aShade; vY=uv.y+uv.x*.35; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragment: /* glsl */ `precision mediump float; varying float vS,vY; uniform float uO;
    void main(){ vec3 c=mix(vec3(.055,.125,.215),vec3(.13,.25,.40),vY*.75); c=mix(c,vec3(.72,.34,.20),step(1.5,vS)*.85);
      float a=uO*(vS>1.5?.72:vS*.62); gl_FragColor=vec4(c*a,a); }`,
}

// ── selective bloom: only what emits light is drawn small, blurred and added back
const TRI = /* glsl */ `varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`
export const blur = {
  vertex: TRI,
  fragment: /* glsl */ `precision mediump float; varying vec2 vU; uniform sampler2D tIn; uniform vec2 uDir;
    void main(){ vec3 c=texture2D(tIn,vU).rgb*.227;
      c+=(texture2D(tIn,vU+uDir*1.385).rgb+texture2D(tIn,vU-uDir*1.385).rgb)*.316;
      c+=(texture2D(tIn,vU+uDir*3.231).rgb+texture2D(tIn,vU-uDir*3.231).rgb)*.0703; gl_FragColor=vec4(c,1.); }`,
}
export const bloom = {
  vertex: TRI,
  fragment: /* glsl */ `precision mediump float; varying vec2 vU; uniform sampler2D tA,tB; uniform float uStrength;
    void main(){ vec3 c=(texture2D(tA,vU).rgb*.85+texture2D(tB,vU).rgb*1.25)*uStrength;
      // fade at the canvas edge, so light never ends in a straight line
      vec2 e=smoothstep(vec2(0.),vec2(.07),vU)*smoothstep(vec2(0.),vec2(.07),1.-vU); c*=e.x*e.y;
      gl_FragColor=vec4(c,max(c.r,max(c.g,c.b))*.55); }`,
}
