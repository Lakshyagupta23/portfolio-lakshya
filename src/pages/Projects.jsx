import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { projects } from "../projects";
import { Footer, Title } from "../components/Common";
import { WorkCard } from "../components/WorkCard";

const filters = {
  All: projects.map(p => p.id),
  Security: ["sentinel", "securemailscope"],
  "Web apps": ["roguedex", "eventure"],
  "Computer vision": ["markface"]
};

export default function Projects() {
  const navigate = useNavigate();
  const {hash} = useLocation();
  const expanded = hash.slice(1);
  const returnPosition = useRef(0);
  const [category, setCategory] = useState("All");
  useEffect(() => {
    if (!expanded) return;
    const id = expanded;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({block:"start"}));
    return () => cancelAnimationFrame(frame);
  }, [expanded]);

  const toggle = id => {
    if (expanded === id) {
      navigate("/projects", {replace:true});
      window.scrollTo({top:returnPosition.current});
    } else {
      returnPosition.current = window.scrollY;
      navigate("#" + id, {replace:true});
    }
  };

  return <>
    <section className="frame page projects">
      <Title label="Selected projects">What I’ve <em>built</em></Title>
      <div className="filters" role="group" aria-label="Filter projects">
        {Object.entries(filters).map(([label, ids]) => <button key={label} aria-pressed={category===label}
          onClick={()=>{setCategory(label); if (hash) navigate("/projects", {replace:true})}}>{label}<sup>{ids.length}</sup></button>)}
      </div>
      <div className="work-grid">
        {projects.filter(p=>filters[category].includes(p.id)).map(p=>
          <WorkCard key={p.id} project={p} expanded={expanded===p.id}
            onToggle={()=>toggle(p.id)}/>)}
      </div>
    </section>
    <Footer/>
  </>;
}
