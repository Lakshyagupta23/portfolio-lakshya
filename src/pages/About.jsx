import Starfield from "../components/Starfield";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Footer, Reveal, Title, Socials } from "../components/Common";

const skills = [
  { cat: "Languages", items: ["Python", "C", "C++", "SQL", "JavaScript"] },
  { cat: "AI / ML & Data", items: ["Machine Learning", "Anomaly Detection (Isolation Forest)", "RAG Systems", "LLM Integration", "Computer Vision (OpenCV, Dlib)"] },
  { cat: "Frameworks & Web", items: ["React", "Next.js", "Node.js", "Express", "tRPC", "FastAPI", "Scikit-Learn"] },
  { cat: "Tools & Databases", items: ["Git", "Docker", "Postman", "MySQL", "SQLite", "TiDB", "Vercel"] },
  { cat: "Core Fundamentals", items: ["Data Structures & Algorithms", "OOP", "DBMS", "REST APIs"] },
];

const timeline = [
  {
    section: "Experience",
    year: "Jan 2026 - Apr 2026",
    title: "AI Intern",
    place: "KVGAI Tech Limited (Remote)",
    detail: "Evaluated, debugged, and benchmarked LLM pipelines using Anthropic Claude and open-source models. Optimized prompt workflows, inference parameters, and response latency across production pipelines.",
  },
  {
    section: "Experience",
    year: "2024 - Present",
    title: "Event Lead",
    place: "Think AI Society",
    detail: "Organized technical workshops, guest speaker sessions, and hackathon prep on AI/ML for 200+ students.",
  },
  {
    section: "Experience",
    year: "2024 - Present",
    title: "Social Media Lead",
    place: "Hacksphere Society",
    detail: "Collaborated with core team members to drive technical outreach campaigns and create digital assets, boosting engagement.",
  },
  {
    section: "Awards",
    year: "Sep 2025",
    title: "Bid2Code Hackathon Winner (1st Place)",
    place: "JECRC University (100+ Teams)",
    detail: "Led a team of four to first place among 100+ teams in a 24-hour competition.",
  },
  {
    section: "Awards",
    year: "2025",
    title: "Top 5 Finalist · Hackstreet Hackathon & SIH 2025",
    place: "Meerut Institute of Technology / Smart India Hackathon",
    detail: "Ranked in the top 5 teams nationally out of 80+ participating colleges at Hackstreet for a real-time collaborative platform prototype, and built Mark My Face for SIH 2025.",
  },
  {
    section: "Education",
    year: "May 2027 (Expected)",
    title: "B.Tech · Computer Science & Engineering (AI & ML)",
    place: "Inderprastha Engineering College, Ghaziabad",
    detail: "My coursework focuses on computer science, artificial intelligence and machine learning.",
  },
  {
    section: "Education",
    year: "May 2023",
    title: "Senior Secondary (Class XII, CBSE)",
    place: "Greenfields Public School, New Delhi",
    detail: "Science Stream.",
  },
];

export default function About() {
  const [tab, setTab] = useState(0);
  const categories = ["Experience", "Awards", "Education"];
  return <>
    <Starfield/>
    <section className="frame page about">
      <div className="about-hero">
        <div>
          <Title label="About me">The Person<br/>Behind the <em>Code</em></Title>
          <p>I’m studying computer science and engineering with a focus on AI and machine learning at Inderprastha Engineering College. I enjoy learning something unfamiliar by trying it out in a project, often with help from AI tools.</p>
          <p>I also perform nukkad natak with Inaayat Dramatics Society. Street theatre has taught me to read an audience and get a point across quickly.</p>
          <div className="profile-actions"><a className="resume-link" href="/resumes/Lakshya_Resume.pdf" target="_blank" rel="noopener noreferrer">Résumé <ArrowUpRight size={16}/></a><Socials/></div>
        </div>
        <figure className="portrait">
          <img src="/lakshya.png" alt="Lakshya Gupta"/>
          <figcaption>Lakshya Gupta</figcaption>
        </figure>
      </div>
      <Reveal className="history">
        <div className="filters" role="group" aria-label="Background">
          {categories.map((name,i)=><button key={name} aria-pressed={tab===i} onClick={()=>setTab(i)}>{name}</button>)}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tab} className="events" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-7}} transition={{duration:.25}}>
            {timeline.filter(item=>item.section===categories[tab]).map(item=>
              <article key={item.title}>
                <span className="date">{item.year}</span>
                <div><h3>{item.title}</h3><span>{item.place}</span><p>{item.detail}</p></div>
              </article>
            )}
          </motion.div>
        </AnimatePresence>
      </Reveal>
      <Reveal className="skillset">
        <h2>Skills <em>& tools</em></h2>
        {skills.map(({cat,items})=><div className="skill-row" key={cat}>
          <h3>{cat}</h3><div className="pills">{items.map(item=><span key={item}>{item}</span>)}</div>
        </div>)}
      </Reveal>
    </section>
    <Footer/>
  </>;
}
