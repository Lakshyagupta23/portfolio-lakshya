// All artwork is vector geometry. Each illustration lives in the same coordinate system.
const list = n => Array.from({length:n}, (_,i)=>i);
const deg = Math.PI/180;

function Network() {
  const targets = [[-124,-72],[-78,13],[43,-130],[111,-66],[186,1],[77,47],[-11,80],[-197,-10]];
  return <g transform="translate(310 329) rotate(-15)">
    <circle r="242" fill="#0c101f" strokeWidth="1.6"/>
    <g opacity=".4">{list(12).map(i => <ellipse key={i} ry="242" rx={242*Math.sin(i*7.5*deg)}/>)}
    {list(15).map(i => <path key={i} d={'M '+(-242*Math.sin((i+1)*Math.PI/16))+' '+(242*Math.cos((i+1)*Math.PI/16))+' q '+(242*Math.sin((i+1)*Math.PI/16))+' 34 '+(484*Math.sin((i+1)*Math.PI/16))+' 0'}/>)}</g>
    <g className="glint">{targets.map(([x,y],i)=><g key={i}>
      <path d={'M-24 -172 Q '+(x*.4)+' '+(-310+8*i)+' '+x+' '+(y-89)} opacity=".76"/>
      <path className="signal" style={{animationDelay:-i*.43+'s'}} d={'M-24 -172 Q '+(x*.4)+' '+(-310+8*i)+' '+x+' '+(y-89)} strokeWidth="3.2" stroke="white"/>
      <circle cx={x} cy={y-89} r="4" fill="#fff"/><circle cx={x} cy={y-89} r="9" opacity=".65"/>
    </g>)}<circle cx="-24" cy="-172" r="7" fill="white"/></g>
  </g>;
}

function MailArt() {
  return <g transform="translate(300 165) rotate(-12) skewX(-6)">
    {list(8).map(i=><rect key={i} x={-138-i*5} y={-83+i*5} width="276" height="166" rx="15" opacity={.7-i*.08} />)}
    <g className="glint">
      <rect x="-138" y="-83" width="276" height="166" rx="15" fill="#0b202d" strokeWidth="2"/>
      <path d="M-132 -77 L-10 11 Q0 18 10 11 L132 -77 M-133 78 L-47 -15 M133 78 L47 -15" strokeWidth="2"/>
      <g transform="translate(104 48)">
        <path d="M0-60L52-39V-8Q52 31 0 60Q-52 31-52-8V-39Z" fill="#092f45" strokeWidth="2"/>
        <path d="M-19-2L-6 11L20-16" stroke="#d4ffff" strokeWidth="6" strokeLinecap="round"/>
      </g>
    </g>
    <path className="scanline" d="M-205 0H205" strokeWidth="2"/>
  </g>;
}

function Deck() {
  return <g transform="translate(300 181)">
    {[-27,-8,13].map((a,i)=><g key={a} transform={'translate('+((i-1)*64)+' 0) rotate('+a+')'}>
      <rect x="-74" y="-104" width="148" height="208" rx="12" fill="#201734" strokeWidth="2"/>
      <rect x="-66" y="-96" width="132" height="192" rx="7" />
      <path d="M-51 -77H-24M51 77H24" strokeWidth="4"/>
      <g className="glint spin-art">{list(8).map(j=><path key={j} transform={'rotate('+j*12+')'} d="M0-57 Q4-8 57 0 Q4 7 0 57 Q-7 4-57 0 Q-7-6 0-57Z"/>)}</g>
    </g>)}
  </g>;
}

function Face(){
  const paths=["M-87-75L-47-110L0-120L47-110L87-75L92-17L72 55L36 99L0 114L-36 99L-72 55L-92-17Z",
    "M0-120L-25-40L-87-75L-73-23L-25-40L-10-21L-73-23L-46-9L-10-21L-16 19L0 30L-37 56L0 71L0 114",
    "M0-120L0-35L-25-40L0 30L-46-9L-69 14L-37 56L-72 55L-69 14L-92-17L-73-23L-47-110L-25-40",
    "M-69 14L-16 19L-37 56L0 50L0 30M-37 56L0 59M-36 99L-37 56M-73-23L-53-32L-10-21"];
  return <g transform="translate(300 174)">
    <g className="glint">{[1,-1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
      <path d="M-102-124H-142V-85M-142 85V124H-102" strokeWidth="3"/>
      {paths.map((d,i)=><path key={i} d={d} opacity=".55"/>)}
      <circle cx="-44" cy="-21" r="4" fill="white"/>
      <circle cx="-69" cy="14" r="3" fill="white"/>
      <circle cx="-37" cy="56" r="3" fill="white"/>
    </g>)}</g>
    <path className="scanline" d="M-165 0H165" strokeWidth="2"/>
  </g>;
}

function Links(){
  return <g transform="translate(300 174) rotate(-33)">
    {list(2).map(i=><g className="glint" key={i} transform={'rotate('+(180*i)+')'}>
      {list(10).map(j=><path key={j} transform={'translate('+(-j*2)+' '+(j*2)+')'} opacity={1-j*.084} strokeWidth="2" d="M-33-51H-95A53 53 0 0 0-95 55H-26A53 53 0 0 0 24-10"/>)}
    </g>)}
  </g>;
}

const views={sentinel:Network,securemailscope:MailArt,roguedex:Deck,markface:Face,eventure:Links};
export default function ProjectArt({id}) {
  const Artwork = views[id];
  return <div className={'cover cover-'+id} aria-hidden="true">
    <svg viewBox="0 0 600 350" fill="none" stroke="currentColor">
      <g opacity=".48" stroke="none" fill="currentColor">
        {list(116).map(i=><circle key={i} cx={(i*571.1)%600} cy={(i*i*191.5)%350} r={i%5===0?1.7:.9}/>)}
      </g>
      <Artwork/>
    </svg>
  </div>;
}
