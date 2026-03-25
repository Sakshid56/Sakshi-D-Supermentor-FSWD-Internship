import { useState } from "react";

// ── Mood Data ──
const MOODS = [
  { emoji: "😄", label: "Happy",   color: "#fde047" },
  { emoji: "😊", label: "Calm",    color: "#86efac" },
  { emoji: "😐", label: "Neutral", color: "#94a3b8" },
  { emoji: "😔", label: "Sad",     color: "#93c5fd" },
  { emoji: "😤", label: "Angry",   color: "#fca5a5" },
  { emoji: "😰", label: "Anxious", color: "#c4b5fd" },
];

// ── Individual Mood Button ──
function MoodButton({ mood, isSelected, onClick }) {
  return (
    <button
      onClick={() => onClick(mood)}
      style={{
        fontSize: "2.5rem",
        padding: "16px",
        borderRadius: "12px",
        border: isSelected ? `3px solid ${mood.color}` : "3px solid transparent",
        background: isSelected ? `${mood.color}30` : "#f8fafc",
        cursor: "pointer",
        transform: isSelected ? "scale(1.15)" : "scale(1)",
        transition: "all .2s",
        boxShadow: isSelected ? `0 4px 15px ${mood.color}60` : "none",
      }}
      title={mood.label}
    >
      {mood.emoji}
    </button>
  );
}

// ── Mood History Item ──
function HistoryItem({ entry }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      padding: "8px 12px", background: "#f8fafc",
      borderRadius: 8, fontSize: ".9rem",
    }}>
      <span style={{ fontSize: "1.4rem" }}>{entry.emoji}</span>
      <span style={{ color: "#555" }}>{entry.label}</span>
      <span style={{ marginLeft: "auto", color: "#aaa", fontSize: ".8rem" }}>
        {entry.time}
      </span>
    </div>
  );
}

// ── Main App ──
export default function App() {
  // State: currently selected mood
  const [currentMood, setCurrentMood] = useState(null);

  // State: array of all logged mood entries
  const [history, setHistory] = useState([]);

  // State: shows/hides history panel
  const [showHistory, setShowHistory] = useState(false);

  // ── Handle mood button click ──
  function handleMoodClick(mood) {
    setCurrentMood(mood); // update selected mood

    // Add to history with timestamp
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setHistory(prev => [
      { ...mood, time: now, id: Date.now() }, // prepend new entry
      ...prev,
    ]);
  }

  // ── Count occurrences of each mood ──
  function getMoodCount(label) {
    return history.filter(h => h.label === label).length;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🌈 Mood Tracker</h1>
      <p style={styles.subtext}>How are you feeling right now?</p>

      {/* ── Mood Buttons Grid ── */}
      <div style={styles.moodGrid}>
        {MOODS.map(mood => (
          <MoodButton
            key={mood.label}
            mood={mood}
            isSelected={currentMood?.label === mood.label}
            onClick={handleMoodClick}
          />
        ))}
      </div>

      {/* ── Current Mood Display ── */}
      {currentMood && (
        <div style={{ ...styles.currentCard, borderColor: currentMood.color }}>
          <span style={{ fontSize: "3rem" }}>{currentMood.emoji}</span>
          <div>
            <div style={styles.moodLabel}>You're feeling</div>
            <div style={{ ...styles.moodName, color: currentMood.color }}>
              {currentMood.label}
            </div>
          </div>
        </div>
      )}

      {/* ── Mood Stats ── */}
      {history.length > 0 && (
        <div style={styles.statsSection}>
          <h3 style={styles.statsTitle}>Today's Mood Stats</h3>
          <div style={styles.statsGrid}>
            {MOODS.map(mood => {
              const count = getMoodCount(mood.label);
              if (count === 0) return null; // only show logged moods
              return (
                <div key={mood.label} style={styles.statChip}>
                  {mood.emoji} {mood.label}: <strong>{count}×</strong>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── History Toggle ── */}
      {history.length > 0 && (
        <button
          onClick={() => setShowHistory(prev => !prev)}
          style={styles.historyBtn}
        >
          {showHistory ? "Hide" : "Show"} History ({history.length} entries)
        </button>
      )}

      {/* ── History List ── */}
      {showHistory && (
        <div style={styles.historyList}>
          {history.map(entry => (
            <HistoryItem key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Styles ──
const styles = {
  container:    { maxWidth: 480, margin: "40px auto", padding: "32px", fontFamily: "Segoe UI, sans-serif", background: "#fff", borderRadius: 20, boxShadow: "0 8px 40px rgba(0,0,0,.12)" },
  heading:      { textAlign: "center", fontSize: "1.8rem", marginBottom: 4 },
  subtext:      { textAlign: "center", color: "#888", marginBottom: 24 },
  moodGrid:     { display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 12, marginBottom: 24 },
  currentCard:  { display: "flex", alignItems: "center", gap: 16, padding: "16px 20px", border: "2px solid", borderRadius: 12, marginBottom: 20, background: "#fafafa" },
  moodLabel:    { color: "#999", fontSize: ".85rem" },
  moodName:     { fontWeight: 700, fontSize: "1.3rem" },
  statsSection: { marginBottom: 16 },
  statsTitle:   { fontSize: ".9rem", color: "#555", marginBottom: 8 },
  statsGrid:    { display: "flex", flexWrap: "wrap", gap: 8 },
  statChip:     { padding: "4px 12px", background: "#f1f5f9", borderRadius: 20, fontSize: ".85rem" },
  historyBtn:   { width: "100%", padding: "10px", background: "#f1f5f9", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 600, color: "#444" },
  historyList:  { marginTop: 12, display: "flex", flexDirection: "column", gap: 6 },
};