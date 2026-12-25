import "./Starfield.css";

const lights = [
  [4, 23], [15, 83], [29, 12], [40, 64], [51, 34], [61, 14],
  [71, 86], [86, 9], [93, 57], [96, 32], [53, 78], [32, 94]
];

export default function Starfield() {
  return <div className="starfield" aria-hidden="true">
    <div className="night-sky">
      {lights.map(([x,y], i) => <i key={x} style={{
        left:x+"%", top:y+"%", animationDelay:-i*1.37+"s"
      }}/>)}
    </div>
  </div>;
}

// The five main stars of Cassiopeia, tilted up towards the form.
const points = [[13,61,7], [70,98,11], [113,46,9], [173,62,7], [212,10,11]];

export function Cassiopeia() {
  return <svg className="cassiopeia" viewBox="0 0 230 112" aria-hidden="true">
    <polyline points={points.map(([x,y])=>x+","+y).join(" ")} fill="none"
      stroke="currentColor" strokeWidth=".85" opacity=".58" pathLength="1" />
    {points.map(([x,y,size], i) => <g key={x} transform={"translate("+x+" "+y+")"}>
      <circle r="2.5" fill="#fff1c9"/>
      <path d="M0 -1 Q.06 -.07 .8 0 Q.06 .07 0 1 Q-.06 .07 -.8 0 Q-.06 -.07 0 -1"
        transform={"scale("+size+")"} fill="#ffe4ae" style={{animationDelay:-i*.95+"s"}}/>
    </g>)}
  </svg>;
}
