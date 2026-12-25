precision highp float;
uniform vec2 resolution;
uniform vec2 pointer;
uniform float time;
uniform int scene;
uniform float blend;
uniform sampler2D noiseMap;

const float PI = 3.14159265;
mat2 rot(float a) {float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float n(vec2 p){return texture2D(noiseMap,p/256.).r;}
float clouds(vec2 p){
  mat2 stepper=mat2(1.65,-1.28,1.28,1.65);
  float f=0.;
  float w=.54;
  for(int i=0;i<5;i++){f+=w*n(p);p=stepper*p;w*=.49;}
  return f;
}
float stars(vec2 uv,float size){
  vec2 p=uv*size;
  vec2 id=floor(p);
  vec4 r=texture2D(noiseMap,(id+.5)/256.);
  if(r.a<.66)return 0.;
  vec2 v=(fract(p)-.1-.8*r.xy)*resolution.x/size;
  float d=dot(v,v);
  float t=pow(r.b,7.);
  return (.2+1.5*t)*exp(-d/(.38+1.1*t))*(.8+.2*sin(time*1.6+100.*r.r))
      + t*t*(.16*exp(-d*.045)+.3*exp(-abs(v.x*v.y)*1.7-d*.028));
}

// Noise on a cylindrical surface. Two projections keep the polar seam invisible.
float filament(float radius,float theta,float speed){
  float r=radius+.014*sin(theta*3.+radius*7.-speed)+.008*sin(theta*5.+radius*6.);
  float t=theta-speed/(.32+.55*radius)+3.5*r;
  vec2 q=vec2(2.2*cos(t)+.41*sin(t*3.),r*14.+.8*sin(t));
  float f=n(q)*.5+n(q*vec2(2.,3.7))*.31+n(q*vec2(4.,11.))*.19;
  return .18+2.1*f*f;
}

vec3 singularity(vec2 p,vec3 sky){
  p=rot(-.31+pointer.x*.11+sin(time*.12)*.023)*p;
  float r=length(p),a=atan(p.y,p.x);
  float k=.235+pointer.y*.066+.018*sin(time*.21);
  // Light from the far side of the disc bends above and below its shadow.
  float b=abs(r-1.);
  float speed=.33*time;
  float flare=filament(r,a,speed);
  float arc=exp(-b*5.4)*flare;
  float hot=.74-.36*p.x/max(.1,r)+.21*sin(a*3.-1.);
  float ring=.85*exp(-b*53.)+1.94*exp(-b*223.);
  float halo=exp(-b*1.96)*(.24+.76*clouds(p*3.+vec2(.03*time,0.)));
  float arcMask=smoothstep(.93,1.04,r);
  float warped=r+.027*sin(3.*a+time*.09);
  float lens=filament(warped*1.95,a,-speed*.64);
  float sheath=exp(-abs(warped-1.11)*8.)*lens;
  float plasma=(arc*.94+sheath*.93+halo*.49)*arcMask*hot;
  float band=smoothstep(-.07,.13,-p.y);
  float incline=mix(k*.74,k,band);
  float j=length(vec2(p.x,p.y/incline));
  float nearEdge=1.29+.21*max(0.,-p.y);
  float inside=smoothstep(nearEdge-.12,nearEdge+.05,j);
  float opacity=inside*mix(smoothstep(1.,1.22,r),1.,band);
  float theta=atan(p.y/incline,p.x);
  float density=filament(j,theta,speed*1.8);
  float rim=exp(-max(0.,j-1.35)*.97);
  float doppler=1.-.26*p.x/max(j,.1);
  float disk=(.36+1.12*density)*rim*opacity*doppler;
  disk+=.32*opacity*exp(-1.5*abs(j-1.54))*filament(j*1.8,theta,speed*2.);
  // Narrow bright equatorial streak and a softly scattered glow.
  float line=abs(p.y+.008*sin(p.x*2.+time*.31));
  float streak=exp(-line*49.)+.48*exp(-line*11.)+.23*exp(-line*3.);
  float horizon=streak*exp(-.83*max(abs(p.x)-.82,0.));
  float light=plasma+ring*(.7+.27*flare)+disk+horizon*(.62+1.05*exp(-b*3.));
  float blaze=.43*exp(-line*170.)*exp(-abs(p.x)*.37);
  float grain=n(gl_FragCoord.xy*1.27+floor(time*10.))-.5;
  light*=1.+grain*.21;
  vec3 tint=vec3(1.,.615,.27);
  vec3 glow=(halo*.07+plasma*.10+streak*.085)*tint;
  vec3 dust=vec3(1.,.81,.49)*pow(max(.0,light),2.35)*.145;
  vec3 core=vec3(1.,.87,.57)*blaze;
  return sky*smoothstep(.97,1.09,r)+glow+core+dust+light*tint*.82;
}

vec3 saturn(vec2 p,vec3 sky){
  p=rot(-.35+pointer.x*.15+.025*sin(time*.18))*p;
  float r=length(p);
  float z=sqrt(max(0.,1.-r*r));
  vec3 norm=vec3(p,z);
  float shine=max(0.,dot(norm,normalize(vec3(-.68,.59,.12))));
  float y=p.y+.14*z+pointer.y*.1*z;
  float x=atan(p.x,z)+time*.06;
  float f=clouds(vec2(x,y*12.));
  float bands=n(vec2(x*.5,y*65.+f*5.))+.35*n(vec2(x,y*210.));
  vec3 color=mix(vec3(.13,.22,.33),vec3(.65,.84,.98),bands*.8);
  vec3 planet=color*(shine*1.22+.014)+vec3(.22,.43,.62)*pow(1.-z,4.)*(.16+shine*2.);
  vec3 glow=vec3(.21,.42,.7)*exp(-abs(r-1.)*6.)*(.08+.28*shine);
  vec3 base=mix(planet,sky,smoothstep(.996,1.002,r))+glow;
  float h=.20+pointer.y*.075;
  float j=length(vec2(p.x,p.y/h));
  float rings=smoothstep(1.26,1.3,j)*(1.-smoothstep(2.34,2.5,j));
  rings*=.34+.49*n(vec2(j*67.,.33))+.36*n(vec2(j*252.,0.));
  rings*=1.-.94*exp(-abs(j-1.96)*50.);
  rings*=1.-.74*exp(-abs(j-2.28)*120.);
  rings*=1.-smoothstep(.99,1.,-p.y+1.)*(1.-step(1.,r));
  float shadow=smoothstep(-.02,.05,-p.y)+smoothstep(.8,1.,length(vec2(p.x*.55+p.y*4.,p.y*2.)));
  return base*(1.-.45*rings)+vec3(.66,.84,1.)*rings*(.18+.72*min(shadow,1.));
}

// Tilt the stellar disk in space, then wind its dust lanes around the core.
vec3 galaxy(vec2 p, vec3 sky){
  vec2 disk=rot(.49+pointer.x*.09)*p;
  disk.y/=.58+pointer.y*.09+.015*sin(time*.19);
  float r=length(disk);
  if(r>3.7) return sky;
  float phase=1.1+time*.042;
  vec2 q=rot(phase)*disk;
  vec2 w=rot(3.65*log(1.+r*2.3))*q;
  float haze=clouds(5.*w);
  float turbulence=clouds(12.*w+4.*haze);
  float a=atan(w.y,w.x)+.52*haze+.18*turbulence;
  float arms=.5+.5*cos(2.*a+.72);
  float wisps=.5+.5*cos(4.*a+r*1.2-1.);
  float matter=(.14+1.2*arms*arms+.47*pow(wisps,4.))*(1.-smoothstep(.8,3.7,r));
  float gas=clouds(w*23.+turbulence*3.);
  float dust=clouds(w*53.+vec2(haze,turbulence)*5.);
  float lanes=pow(max(0.,gas+.65*haze+.47*dust-.46),3.);
  float volume=exp(-r*1.18)*matter*(.25+2.4*lanes);
  float scatter=n(q*690.);
  float grit=n(q*317.);
  float field=pow(scatter,12.)*16.+pow(grit,16.)*8.;
  float bulge=length(vec2(disk.x,disk.y*.69));
  vec3 amber=vec3(1.,.57,.21);
  vec3 light=vec3(1.,.84,.60);
  vec3 glow=amber*(2.2*exp(-bulge*4.7)+.19*exp(-length(p)*1.65));
  glow+=light*(8.*exp(-bulge*13.)+1.5*exp(-bulge*6.2));
  vec3 clusters=mix(amber,light,gas)*volume*(1.22+.94*field);
  vec3 fine=light*pow(max(0.,scatter*.65+grit*.35),12.)*matter*4.;
  return glow+sky+clusters+fine;
}

vec3 artwork(int index, vec2 p, vec3 sky){
  vec3 color=index==0?singularity(p,sky):index==1?saturn(p,sky):galaxy(p,sky);
  return 1.-exp(-max(color,vec3(0.)));
}

void main(){
  vec2 uv=gl_FragCoord.xy/resolution;
  vec2 p=(uv-.5)*vec2(resolution.x/resolution.y,1.)*5.18;
  p-=pointer*vec2(.08,.06);
  float dust=clouds(p*1.64+time*.009);
  float particles=stars(uv+pointer*.003,89.)+stars(uv+pointer*.008,37.);
  vec3 sky=vec3(1.,.88,.74)*particles+vec3(1.,.69,.42)*max(0.,dust-.34)*.058;
  vec3 color=artwork(scene,p,sky);
  if(blend<1.){
    vec3 previous=artwork(scene==0?2:scene-1,p,sky);
    color=mix(previous,color,smoothstep(0.,1.,blend));
  }
  gl_FragColor=vec4(color,1.);
}
