import React from "react";

const skills = [
  { name: "HTML", level: 90 },
  { name: "CSS", level: 70 },
  { name: "JavaScript", level: 55 },
  { name: "NodeJS", level: 70 },
  { name: "Python", level: 70 },
  { name: "jQuery", level: 80 },
];

const progressContainerStyle = {
  backgroundColor: "#1e1e1e",
  borderRadius: "5px",
  overflow: "hidden",
  height: "10px",
  width: "100%",
  marginTop: "5px",
};

const progressBarStyle = (level: Number) => ({
  height: "10px",
  backgroundColor: "#f4b841", // yellow-orange
  width: `${level}%`,
});

function SkillsPage() {
  return (
    <section
      style={{ padding: "40px" }}
    >
      <h2 style={{ fontSize: "32px", fontWeight: "bold" }}>Skills</h2>
      <p style={{ margin: "10px 0 30px", color: "#aaa" }}>
        Proficient in front-end and back-end technologies, with strong expertise
        in HTML, CSS, JavaScript, Python, and modern web frameworks.
      </p>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}
      >
        {skills.map((skill) => (
          <div key={skill.name}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: "600",
                marginBottom: "5px",
              }}
            >
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div style={progressContainerStyle}>
              <div style={progressBarStyle(skill.level)}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsPage;
