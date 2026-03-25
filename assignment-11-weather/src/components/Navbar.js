// components/Navbar.jsx
import { Link, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { path: "/",        label: "Home"     },
  { path: "/about",   label: "About"    },
  { path: "/projects",label: "Projects" },
  { path: "/contact", label: "Contact"  },
];

export default function Navbar() {
  const location = useLocation(); // get current path

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>⚡ DevPortfolio</Link>

      <ul style={styles.links}>
        {NAV_LINKS.map(link => (
          <li key={link.path}>
            <Link
              to={link.path}
              style={{
                ...styles.link,
                // Active link: yellow underline
                borderBottom: location.pathname === link.path
                  ? "2px solid #f59e0b"
                  : "2px solid transparent",
                color: location.pathname === link.path ? "#f59e0b" : "#ccc",
              }}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const styles = {
  nav:   { display:"flex", alignItems:"center", justifyContent:"space-between", padding:"14px 40px", background:"#1e1b4b", position:"sticky", top:0, zIndex:99 },
  logo:  { color:"#a78bfa", fontWeight:700, fontSize:"1.2rem", textDecoration:"none" },
  links: { display:"flex", gap:28, listStyle:"none" },
  link:  { textDecoration:"none", fontSize:".9rem", paddingBottom:4, transition:"color .2s" },
};