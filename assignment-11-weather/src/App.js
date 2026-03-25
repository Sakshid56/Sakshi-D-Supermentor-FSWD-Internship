// App.jsx — Root Router Setup
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar       from "./components/Navbar";
import Home         from "./pages/Home";
import About        from "./pages/About";
import Projects     from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact      from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      {/* Navbar is OUTSIDE Routes — renders on every page */}
      <Navbar />

      {/* Routes — only ONE route renders at a time */}
      <Routes>
        <Route path="/"              element={<Home />}          />
        <Route path="/about"         element={<About />}         />
        <Route path="/projects"      element={<Projects />}      />
        <Route path="/projects/:id"  element={<ProjectDetail />} />
        <Route path="/contact"       element={<Contact />}       />
        {/* 404 Catch-all */}
        <Route path="*" element={
          <div style={{ textAlign:"center", padding:"80px" }}>
            <h2>404 – Page Not Found</h2>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}