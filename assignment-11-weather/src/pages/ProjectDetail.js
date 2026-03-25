import { useParams, useNavigate } from "react-router-dom";

const projectDetails = {
  1: { name:"Weather App", desc:"Real-time weather using API", tech:["React","API"] },
  2: { name:"Task Manager", desc:"Task app with localStorage", tech:["React","Hooks"] },
  3: { name:"Portfolio", desc:"Multi-page React app", tech:["React","Router"] },
};

const styles = {
  page: { maxWidth:900, margin:"0 auto", padding:"40px 24px", fontFamily:"Segoe UI,sans-serif" },
  backBtn: { padding:"8px 16px", background:"#e2e8f0", border:"none", borderRadius:8, cursor:"pointer", marginBottom:20 },
  tech: { display:"inline-block", margin:"0 6px", padding:"3px 10px", background:"#dbeafe", borderRadius:20 }
};

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectDetails[id];

  if (!project) return <p>Project not found</p>;

  return (
    <div style={styles.page}>
      <button onClick={() => navigate(-1)} style={styles.backBtn}>← Back</button>
      <h1>{project.name}</h1>
      <p>{project.desc}</p>
      <div>
        {project.tech.map(t => (
          <span key={t} style={styles.tech}>{t}</span>
        ))}
      </div>
    </div>
  );
}