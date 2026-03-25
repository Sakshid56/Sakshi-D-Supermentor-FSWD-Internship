// ════════════════════════════════════
// STUDENT MANAGER
// ════════════════════════════════════

// ── Student Data (Array of Objects) ──
const students = [
  { id: 1, name: "Arjun Sharma",   marks: [85, 92, 78, 90, 88] },
  { id: 2, name: "Priya Mehta",    marks: [72, 68, 75, 80, 65] },
  { id: 3, name: "Rahul Nair",     marks: [55, 60, 48, 52, 58] },
  { id: 4, name: "Sneha Rao",      marks: [95, 98, 92, 97, 99] },
  { id: 5, name: "Vikram Das",     marks: [40, 35, 42, 38, 45] },
];

const PASS_MARK = 60; // minimum average to pass
const SUBJECTS  = ["Maths", "Physics", "Chemistry", "CS", "English"];

// ── Utility: Calculate Average of an Array ──
function getAverage(marksArray) {
  const sum = marksArray.reduce((total, mark) => total + mark, 0);
  return (sum / marksArray.length).toFixed(2); // 2 decimal places
}

// ── Utility: Get Grade from Average ──
function getGrade(avg) {
  if (avg >= 90) return "A+";
  if (avg >= 80) return "A";
  if (avg >= 70) return "B";
  if (avg >= 60) return "C";
  return "F";
}

// ── 1. Display All Students ──
function displayAll() {
  console.log("\n╔══════════════════════════════════════════════════╗");
  console.log("║          STUDENT REPORT CARD                    ║");
  console.log("╚══════════════════════════════════════════════════╝");
  console.log("ID  Name              Avg    Grade  Status");
  console.log("────────────────────────────────────────────────────");

  students.forEach(student => {
    const avg    = getAverage(student.marks);
    const grade  = getGrade(Number(avg));
    const status = avg >= PASS_MARK ? "✅ PASS" : "❌ FAIL";
    console.log(
      `${student.id}   ${student.name.padEnd(18)} ${avg}  ${grade}      ${status}`
    );
  });
}

// ── 2. Find Top Scorer ──
function findTopScorer() {
  const top = students.reduce((best, current) => {
    return getAverage(current.marks) > getAverage(best.marks) ? current : best;
  });
  console.log(`\n🏆 Top Scorer: ${top.name} — Avg: ${getAverage(top.marks)}`);
}

// ── 3. Find Failing Students ──
function getFailingStudents() {
  const failing = students.filter(s => getAverage(s.marks) < PASS_MARK);
  console.log("\n❌ Failing Students:");
  if (failing.length === 0) {
    console.log("  All students passed!");
  } else {
    failing.forEach(s =>
      console.log(`  - ${s.name} (Avg: ${getAverage(s.marks)})`)
    );
  }
}

// ── 4. Class Average ──
function classAverage() {
  const allAvgs = students.map(s => Number(getAverage(s.marks)));
  const classAvg = (allAvgs.reduce((a, b) => a + b, 0) / allAvgs.length).toFixed(2);
  console.log(`\n📊 Class Average: ${classAvg}`);
}

// ── 5. Subject-wise Highest Scorer ──
function subjectWiseTop() {
  console.log("\n📚 Subject-wise Top Scorer:");
  SUBJECTS.forEach((subject, index) => {
    const top = students.reduce((best, current) =>
      current.marks[index] > best.marks[index] ? current : best
    );
    console.log(`  ${subject.padEnd(12)}: ${top.name} (${top.marks[index]})`);
  });
}

// ── 6. Add a New Student ──
function addStudent(name, marks) {
  const newId = students.length + 1;
  students.push({ id: newId, name, marks });
  console.log(`\n✅ Added student: ${name}`);
}

// ── 7. Sort by Average (Descending) ──
function sortByAverage() {
  const sorted = [...students].sort(
    (a, b) => getAverage(b.marks) - getAverage(a.marks)
  );
  console.log("\n🔢 Students Ranked by Average:");
  sorted.forEach((s, i) =>
    console.log(`  ${i + 1}. ${s.name.padEnd(18)} ${getAverage(s.marks)}`)
  );
}

// ── RUN ALL FEATURES ──
displayAll();
findTopScorer();
getFailingStudents();
classAverage();
subjectWiseTop();
addStudent("Kavya Shetty", [88, 76, 82, 91, 79]);
displayAll();      // show updated list
sortByAverage();