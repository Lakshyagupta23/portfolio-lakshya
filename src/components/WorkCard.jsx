import { ArrowUpRight, Plus, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./Common";
import ProjectArt from "./ProjectArt";

export function WorkCard({project: p, featured = false, expanded, onToggle}) {
  const body = <>
    <ProjectArt id={p.id}/>
    <div className="work-caption">
      <span className="work-type">{p.category}</span>
      <h3>{p.title}</h3>
      <span className="project-sub">{p.subtitle}</span>
      <span className="card-arrow">{featured ? <ArrowUpRight/> : <Plus />}</span>
    </div>
  </>;
  return <Reveal className="work-shell">
    <article className={'work-card' + (expanded ? " expanded" : "")} id={featured ? undefined : p.id}>
      {featured ? <Link to={'/projects#'+p.id} className="work-link">{body}</Link> :
        <button aria-expanded={expanded} aria-controls={'detail-'+p.id} onClick={onToggle} className="work-link">{body}</button>}
      <AnimatePresence initial={false}>
        {expanded && <motion.div id={'detail-'+p.id} className="work-extra"
          initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}
          transition={{duration:.38,ease:[.22,1,.36,1]}}>
          <div>
            <p>{p.description}</p>
            <ul>{p.bullets.map(b=><li key={b}>{b}</li>)}</ul>
            <div className="pills">{p.tech.map(t=><span key={t}>{t}</span>)}</div>
            <div className="work-actions">
              <a href={p.github} target="_blank" rel="noopener noreferrer"><Github size={17}/>{p.githubLabel}</a>
              {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live site <ArrowUpRight size={17}/></a>}
            </div>
          </div>
        </motion.div>}
      </AnimatePresence>
    </article>
  </Reveal>;
}
