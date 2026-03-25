// ════════════════════════════════════════════════
// Student Management REST API — Node.js + Express
// ════════════════════════════════════════════════

const express = require("express");
const app     = express();
const PORT    = 3000;

// ── Middleware ──────────────────────────────────
// Parse incoming JSON body (for POST/PUT requests)
app.use(express.json());

// Logger middleware — logs every request
app.use((req, res, next) => {
  const now = new Date().toLocaleTimeString();
  console.log(`[${now}] ${req.method} ${req.url}`);
  next(); // MUST call next() or request hangs
});

// ── In-memory "Database" (Array of Objects) ──
let students = [
  { id:1, name:"Arjun Sharma",  age:20, cgpa:8.7, branch:"CSE" },
  { id:2, name:"Priya Mehta",   age:21, cgpa:7.2, branch:"ECE" },
  { id:3, name:"Rahul Nair",    age:20, cgpa:6.5, branch:"ME"  },
  { id:4, name:"Sneha Rao",     age:22, cgpa:9.1, branch:"CSE" },
];
let nextId = 5; // auto-increment counter

// ════════════════════════════════════════════════
// ROUTES
// ════════════════════════════════════════════════

// ── HOME ────────────────────────────────────────
// GET /
app.get("/", (req, res) => {
  res.send(`
    <h1>Student API 🎓</h1>
    <p>Available endpoints:</p>
    <ul>
      <li>GET    /students         — list all</li>
      <li>GET    /students/:id     — get one</li>
      <li>GET    /students/search?name=arjun</li>
      <li>POST   /students         — add new</li>
      <li>PUT    /students/:id     — update</li>
      <li>DELETE /students/:id     — delete</li>
    </ul>
  `);
});

// ── GET ALL STUDENTS ──────────────────────────
// GET /students
app.get("/students", (req, res) => {
  res.json({
    success: true,
    count:   students.length,
    data:    students,
  });
});

// ── SEARCH STUDENTS ──────────────────────────
// GET /students/search?name=arjun&branch=CSE
app.get("/students/search", (req, res) => {
  const { name, branch, minCgpa } = req.query;

  let results = students;

  if (name)    results = results.filter(s => s.name.toLowerCase().includes(name.toLowerCase()));
  if (branch)  results = results.filter(s => s.branch === branch.toUpperCase());
  if (minCgpa) results = results.filter(s => s.cgpa >= parseFloat(minCgpa));

  res.json({ success:true, count:results.length, data:results });
});

// ── GET ONE STUDENT ──────────────────────────
// GET /students/2
app.get("/students/:id", (req, res) => {
  const id      = parseInt(req.params.id);       // URL param → integer
  const student = students.find(s => s.id === id);

  if (!student) {
    // 404 if not found
    return res.status(404).json({ success:false, message:`Student with id ${id} not found` });
  }

  res.json({ success:true, data:student });
});

// ── ADD NEW STUDENT ──────────────────────────
// POST /students
// Body: { "name":"Kavya", "age":20, "cgpa":8.1, "branch":"CSE" }
app.post("/students", (req, res) => {
  const { name, age, cgpa, branch } = req.body;

  // Validation — all fields required
  if (!name || !age || !cgpa || !branch) {
    return res.status(400).json({
      success: false,
      message: "All fields required: name, age, cgpa, branch",
    });
  }

  const newStudent = {
    id:     nextId++,
    name:   name.trim(),
    age:    parseInt(age),
    cgpa:   parseFloat(cgpa),
    branch: branch.toUpperCase(),
  };

  students.push(newStudent);

  // 201 = Created
  res.status(201).json({ success:true, message:"Student added!", data:newStudent });
});

// ── UPDATE STUDENT ───────────────────────────
// PUT /students/2
// Body: { "cgpa": 7.8 }  ← only update provided fields
app.put("/students/:id", (req, res) => {
  const id    = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ success:false, message:`Student ${id} not found` });
  }

  // Merge old data with new data (spread operator)
  const updated = { ...students[index], ...req.body, id }; // id cannot change
  students[index] = updated;

  res.json({ success:true, message:"Student updated!", data:updated });
});

// ── DELETE STUDENT ───────────────────────────
// DELETE /students/3
app.delete("/students/:id", (req, res) => {
  const id    = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ success:false, message:`Student ${id} not found` });
  }

  const deleted = students.splice(index, 1)[0]; // remove from array
  res.json({ success:true, message:"Student deleted!", data:deleted });
});

// ── STATS ROUTE ──────────────────────────────
// GET /stats
app.get("/stats", (req, res) => {
  const avgCgpa = (students.reduce((sum,s) => sum+s.cgpa, 0) / students.length).toFixed(2);
  const topStudent = students.reduce((best,s) => s.cgpa > best.cgpa ? s : best, students[0]);

  const branchCount = students.reduce((acc, s) => {
    acc[s.branch] = (acc[s.branch] || 0) + 1;
    return acc;
  }, {});

  res.json({
    success:    true,
    totalStudents: students.length,
    avgCgpa,
    topStudent: topStudent?.name,
    branchCount,
  });
});

// ── 404 Handler (for unknown routes) ─────────
app.use((req, res) => {
  res.status(404).json({ success:false, message:"Route not found" });
});

// ── Global Error Handler ──────────────────────
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);
  res.status(500).json({ success:false, message:"Internal server error" });
});

// ── START SERVER ─────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Student API running at http://localhost:${PORT}`);
  console.log("Press Ctrl+C to stop\n");
});