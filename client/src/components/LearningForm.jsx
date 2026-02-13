import { useState } from "react";
import axios from "axios";

function LearningForm({ setResult }) {
  const [goal, setGoal] = useState("");
  const [dailyStudyHours, setDailyStudyHours] = useState("");
  const [loading, setLoading] = useState(false);

  const [skillName, setSkillName] = useState("");
  const [skillRating, setSkillRating] = useState(1);
  const [skills, setSkills] = useState({});

  const addSkill = () => {
    if (!skillName) return;

    setSkills({
      ...skills,
      [skillName]: Number(skillRating)
    });

    setSkillName("");
    setSkillRating(1);
  };

  const removeSkill = (name) => {
    const updated = { ...skills };
    delete updated[name];
    setSkills(updated);
  };

  const generatePath = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      console.log("SENDING DATA:", {
        skills,
        goal,
        daily_study_hours: dailyStudyHours
      });


      const res = await axios.post(
        "http://localhost:5000/api/learning-path/generate",
        {
          skills,
          goal,
          daily_study_hours: Number(dailyStudyHours)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setResult(res.data.data.aiResponse);

    } catch (error) {
      console.log("AI ERROR:", error.response?.data);
      alert("Failed to generate learning path");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        marginTop: "20px"
      }}
    >
      <h2>🚀 Generate Your AI Learning Path</h2>

      {/* Goal */}
      <input
        type="text"
        placeholder="Enter your career goal"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        style={inputStyle}
      />

      {/* Study Hours */}
      <input
        type="number"
        placeholder="Daily Study Hours"
        value={dailyStudyHours}
        onChange={(e) => setDailyStudyHours(e.target.value)}
        style={inputStyle}
      />

      {/* Add Skill Section */}
      <h3 style={{ marginTop: "20px" }}>📊 Add Your Skills</h3>

      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Skill name"
          value={skillName}
          onChange={(e) => setSkillName(e.target.value)}
          style={{ ...inputStyle, flex: 2 }}
        />

        <select
          value={skillRating}
          onChange={(e) => setSkillRating(e.target.value)}
          style={{ ...inputStyle, flex: 1 }}
        >
          {[1,2,3,4,5].map(num => (
            <option key={num} value={num}>{num}</option>
          ))}
        </select>

        <button
          onClick={addSkill}
          style={addButtonStyle}
        >
          Add
        </button>
      </div>

      {/* Skill List */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {Object.entries(skills).map(([name, rating]) => (
          <div
            key={name}
            style={{
              backgroundColor: "#e0f2fe",
              padding: "6px 10px",
              borderRadius: "20px",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}
          >
            {name} (Level {rating})
            <span
              onClick={() => removeSkill(name)}
              style={{
                cursor: "pointer",
                color: "red",
                fontWeight: "bold"
              }}
            >
              ×
            </span>
          </div>
        ))}
      </div>

      {/* Generate Button */}
      <button
        onClick={generatePath}
        disabled={loading}
        style={generateButtonStyle}
      >
        {loading ? "Generating..." : "Generate Learning Path"}
      </button>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #cbd5e1",
  marginBottom: "10px"
};

const addButtonStyle = {
  padding: "10px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const generateButtonStyle = {
  marginTop: "20px",
  padding: "10px 20px",
  background: "linear-gradient(90deg, #2563eb, #06b6d4)",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold"
};

export default LearningForm;
