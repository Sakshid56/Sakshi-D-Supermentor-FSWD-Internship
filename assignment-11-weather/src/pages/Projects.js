import { Link } from "react-router-dom";

const projects = [
  { id: 1, name: "Weather App",  tech: "React + API" },
  { id: 2, name: "Task Manager", tech: "React Hooks" },
  { id: 3, name: "Portfolio",    tech: "React Router" },
];

const styles = {
  page: { maxWidth:900, margin:"0 auto", padding:"40px 24px", fontFamily:"Segoe UI,sans-serif" },
  grid: { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:16, marginTop:20 },
  card: { display:"block", padding:20, background:"#f8fafc", borderRadius:12, textDecoration:"none", color:"#111", border:"1px solid #e2e8f0" },
  viewBtn: { display:"inline-block", marginTop:12, color:"#3b82f6" }
};

export default function Projects() {
  return (
    <div style={styles.page}>
      <h1>My Projects</h1>
      <div style={styles.grid}>
        {projects.map(p => (
          <Link key={p.id} to={`/projects/${p.id}`} style={styles.card}>
            <h3>{p.name}</h3>
            <p style={{ color:"#888" }}>{p.tech}</p>
            <span style={styles.viewBtn}>View Details →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}