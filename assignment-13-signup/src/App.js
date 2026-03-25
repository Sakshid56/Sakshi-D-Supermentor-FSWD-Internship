import { useState, useCallback } from "react";

// ── Custom Hook: manages form state & validation ──
function useForm(initialValues) {
  const [values, setValues]   = useState(initialValues);
  const [errors, setErrors]   = useState({});
  const [touched, setTouched] = useState({});

  // Update a single field
  const handleChange = useCallback((name, value) => {
    setValues(prev => ({ ...prev, [name]: value }));
  }, []);

  // Mark field as "touched" on blur
  const handleBlur = useCallback((name) => {
    setTouched(prev => ({ ...prev, [name]: true }));
  }, []);

  const setFieldError = (name, msg) =>
    setErrors(prev => ({ ...prev, [name]: msg }));

  const clearFieldError = (name) =>
    setErrors(prev => ({ ...prev, [name]: "" }));

  return { values, errors, touched, handleChange, handleBlur, setFieldError, clearFieldError };
}

// ── Validation Rules ──
const RULES = {
  username: v => {
    if (v.length < 3)          return "Username must be 3+ characters";
    if (!/^[a-z0-9_]+$/.test(v)) return "Only lowercase letters, numbers, underscores";
    return "";
  },
  email: v => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email";
    return "";
  },
  password: v => {
    if (v.length < 8)              return "At least 8 characters";
    if (!/[A-Z]/.test(v))           return "Include at least one uppercase letter";
    if (!/[0-9]/.test(v))           return "Include at least one number";
    if (!/[!@#$%^&*]/.test(v))      return "Include at least one special character (!@#$%^&*)";
    return "";
  },
};

// Simulate async username check (in real app: API call)
const TAKEN_USERNAMES = ["admin", "arjun", "test", "user123"];
async function checkUsernameAvailable(username) {
  await new Promise(r => setTimeout(r, 600)); // simulate delay
  return !TAKEN_USERNAMES.includes(username.toLowerCase());
}

// ── Password Strength Meter ──
function PasswordStrength({ password }) {
  const checks = [
    { label: "8+ characters",         ok: password.length >= 8 },
    { label: "Uppercase letter",       ok: /[A-Z]/.test(password) },
    { label: "Number",                 ok: /[0-9]/.test(password) },
    { label: "Special character",      ok: /[!@#$%^&*]/.test(password) },
  ];
  const score  = checks.filter(c => c.ok).length;
  const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e"];
  const labels = ["Weak", "Fair", "Good", "Strong 💪"];

  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ display:"flex", gap:4, marginBottom:6 }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{
            flex:1, height:4, borderRadius:2,
            background: i < score ? colors[score-1] : "#e2e8f0",
            transition:"background .3s",
          }}/>
        ))}
      </div>
      {password && <p style={{ fontSize:".75rem", color:colors[score-1] || "#aaa" }}>{score > 0 ? labels[score-1] : ""}</p>}
      <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginTop:6 }}>
        {checks.map(c => (
          <span key={c.label} style={{
            fontSize:".72rem", padding:"2px 8px", borderRadius:10,
            background: c.ok ? "#dcfce7" : "#f1f5f9",
            color:      c.ok ? "#16a34a" : "#94a3b8",
          }}>
            {c.ok ? "✓" : "○"} {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Field Component ──
function Field({ label, error, touched, children }) {
  return (
    <div style={{ marginBottom:16 }}>
      <label style={{ display:"block", fontWeight:600, fontSize:".85rem", color:"#475569", marginBottom:5 }}>
        {label}
      </label>
      {children}
      {touched && error && (
        <p style={{ color:"#ef4444", fontSize:".76rem", marginTop:4 }}>{error}</p>
      )}
    </div>
  );
}

// ── Main Signup Component ──
export default function SmartSignup() {
  const form = useForm({ username:"", email:"", password:"", confirm:"" });
  const [usernameStatus, setUsernameStatus] = useState(""); // "checking"|"taken"|"ok"
  const [submitted, setSubmitted]           = useState(false);

  // Validate username as user types (debounce effect)
  async function handleUsernameChange(val) {
    form.handleChange("username", val);
    form.clearFieldError("username");

    const ruleErr = RULES.username(val);
    if (ruleErr) { form.setFieldError("username", ruleErr); setUsernameStatus(""); return; }

    // Check availability
    setUsernameStatus("checking");
    const available = await checkUsernameAvailable(val);
    if (available) {
      setUsernameStatus("ok");
    } else {
      setUsernameStatus("taken");
      form.setFieldError("username", `"${val}" is already taken`);
    }
  }

  function handlePasswordChange(val) {
    form.handleChange("password", val);
    const err = RULES.password(val);
    if (form.touched.password) err ? form.setFieldError("password", err) : form.clearFieldError("password");
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Final validation
    const { username, email, password, confirm } = form.values;
    let valid = true;

    ["username","email","password"].forEach(f => {
      const err = RULES[f](form.values[f]);
      if (err) { form.setFieldError(f, err); valid = false; }
    });

    if (password !== confirm) { form.setFieldError("confirm","Passwords do not match"); valid = false; }
    if (usernameStatus === "taken") valid = false;
    if (!valid) return;

    setSubmitted(true);
  }

  const inputStyle = (name) => ({
    width:"100%", padding:"10px 14px",
    border:"2px solid",
    borderColor: form.touched[name] && form.errors[name] ? "#ef4444"
               : form.touched[name] && !form.errors[name] ? "#22c55e"
               : "#e2e8f0",
    borderRadius:8, fontSize:".95rem", outline:"none", boxSizing:"border-box",
  });

  if (submitted) {
    return (
      <div style={{ ...styles.card, textAlign:"center" }}>
        <div style={{ fontSize:"4rem" }}>🎉</div>
        <h2 style={{ color:"#16a34a" }}>Account Created!</h2>
        <p style={{ color:"#666", marginTop:8 }}>Welcome, @{form.values.username}!</p>
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Create Your Account</h2>

        <form onSubmit={handleSubmit}>

          {/* Username with availability check */}
          <Field label="Username" error={form.errors.username} touched={form.touched.username}>
            <div style={{ position:"relative" }}>
              <input
                value={form.values.username}
                onChange={e => handleUsernameChange(e.target.value)}
                onBlur={() => form.handleBlur("username")}
                placeholder="arjun_dev"
                style={{ ...inputStyle("username"), paddingRight:36 }}
              />
              <span style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)" }}>
                {usernameStatus === "checking" && "⏳"}
                {usernameStatus === "ok"       && "✅"}
                {usernameStatus === "taken"    && "❌"}
              </span>
            </div>
          </Field>

          {/* Email */}
          <Field label="Email" error={form.errors.email} touched={form.touched.email}>
            <input
              type="email"
              value={form.values.email}
              onChange={e => { form.handleChange("email",e.target.value); const err=RULES.email(e.target.value); err?form.setFieldError("email",err):form.clearFieldError("email"); }}
              onBlur={() => form.handleBlur("email")}
              placeholder="you@email.com"
              style={inputStyle("email")}
            />
          </Field>

          {/* Password */}
          <Field label="Password" error={form.errors.password} touched={form.touched.password}>
            <input
              type="password"
              value={form.values.password}
              onChange={e => handlePasswordChange(e.target.value)}
              onBlur={() => { form.handleBlur("password"); const err=RULES.password(form.values.password); err?form.setFieldError("password",err):form.clearFieldError("password"); }}
              placeholder="Min 8 chars"
              style={inputStyle("password")}
            />
            <PasswordStrength password={form.values.password} />
          </Field>

          {/* Confirm Password */}
          <Field label="Confirm Password" error={form.errors.confirm} touched={form.touched.confirm}>
            <input
              type="password"
              value={form.values.confirm}
              onChange={e => { form.handleChange("confirm",e.target.value); if (e.target.value !== form.values.password) form.setFieldError("confirm","Passwords do not match"); else form.clearFieldError("confirm"); }}
              onBlur={() => form.handleBlur("confirm")}
              placeholder="Re-enter password"
              style={inputStyle("confirm")}
            />
          </Field>

          <button type="submit" style={styles.submitBtn}>Create Account →</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  wrapper:   { minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"linear-gradient(135deg,#667eea,#764ba2)", padding:16 },
  card:      { background:"#fff", padding:"36px 40px", borderRadius:16, width:"100%", maxWidth:460, boxShadow:"0 20px 60px rgba(0,0,0,.25)" },
  heading:   { textAlign:"center", marginBottom:24, fontSize:"1.5rem", color:"#1e293b" },
  submitBtn: { width:"100%", padding:"12px", background:"linear-gradient(90deg,#667eea,#764ba2)", color:"#fff", border:"none", borderRadius:8, fontSize:"1rem", fontWeight:700, cursor:"pointer", marginTop:8 },
};