function LearningResult({ result }) {
  if (!result) return null;

  const percentage = result.skill_match_percentage || 0;

  return (
    <div style={{ marginTop: "40px" }}>
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "14px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)"
        }}
      >
        {/* Goal Section */}
        <h2 style={{ marginBottom: "10px" }}>
          🎯 {result.suggested_goal}
        </h2>

        <p style={{ color: "#64748b", marginBottom: "20px" }}>
          {result.match_analysis}
        </p>

        {/* Skill Match Progress */}
        <div style={{ marginBottom: "30px" }}>
          <h3>📊 Skill Match</h3>
          <p style={{ fontWeight: "bold" }}>{percentage}%</p>

          <div
            style={{
              height: "12px",
              backgroundColor: "#e2e8f0",
              borderRadius: "20px",
              overflow: "hidden"
            }}
          >
            <div
              style={{
                width: `${percentage}%`,
                height: "100%",
                background: "linear-gradient(90deg, #2563eb, #06b6d4)",
                transition: "width 0.5s ease-in-out"
              }}
            />
          </div>
        </div>

        {/* Missing Skills */}
        {result.missing_skills?.length > 0 && (
          <div style={{ marginBottom: "30px" }}>
            <h3>🚨 Missing Skills</h3>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "10px"
              }}
            >
              {result.missing_skills.map((skill, index) => (
                <span
                  key={index}
                  style={{
                    backgroundColor: "#fee2e2",
                    color: "#991b1b",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontSize: "14px"
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Learning Roadmap */}
        {result.learning_path?.length > 0 && (
          <div style={{ marginBottom: "30px" }}>
            <h3>📚 Learning Roadmap</h3>

            {result.learning_path.map((phase, index) => (
              <div
                key={index}
                style={{
                  marginTop: "15px",
                  padding: "15px",
                  backgroundColor: "#f1f5f9",
                  borderRadius: "10px"
                }}
              >
                <strong>
                  Phase {phase.phase}: {phase.title}
                </strong>

                <ul style={{ marginTop: "10px" }}>
                  {phase.topics.map((topic, i) => (
                    <li key={i}>{topic}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Recommended Courses */}
        {result.recommended_courses?.length > 0 && (
          <div style={{ marginBottom: "30px" }}>
            <h3>📚 Recommended Courses</h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                gap: "20px",
                marginTop: "15px"
              }}
            >
              {result.recommended_courses.map((course, index) => (
                <div
                  key={index}
                  style={{
                    background: "white",
                    borderRadius: "10px",
                    padding: "15px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                    borderTop: "4px solid #2563eb"
                  }}
                >
                  <h4 style={{ marginBottom: "8px" }}>
                    {course.title}
                  </h4>

                  <p style={{ fontSize: "14px", color: "#64748b" }}>
                    Skill: {course.skill}
                  </p>

                  <span
                    style={{
                      display: "inline-block",
                      marginTop: "10px",
                      padding: "4px 8px",
                      backgroundColor: "#e0f2fe",
                      color: "#0369a1",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: "bold"
                    }}
                  >
                    {course.platform}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Timeline */}
        {result.timeline_estimation && (
          <div>
            <h3>⏳ Estimated Timeline</h3>

            <div
              style={{
                backgroundColor: "#f8fafc",
                padding: "15px",
                borderRadius: "10px",
                marginTop: "10px"
              }}
            >
              <p>
                <strong>Total Hours:</strong>{" "}
                {result.timeline_estimation.estimated_total_hours}
              </p>

              <p>
                <strong>Estimated Duration:</strong>{" "}
                {result.timeline_estimation.estimated_duration_weeks} weeks
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LearningResult;
