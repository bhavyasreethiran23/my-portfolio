export default function Skills() {
  const skills = ["JavaScript", "React", "Python","c","HTML","CSS"];

  return (
    <section style={styles.section}>
      <h2>Skills</h2>

      <div style={styles.container}>
        {skills.map((skill) => (
          <span key={skill} style={styles.skill}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "40px",
    textAlign: "center",
    background: "#f3f4f6",
  },
  container: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    flexWrap: "wrap",
  },
  skill: {
    background: "#2563eb",
    color: "white",
    padding: "8px 15px",
    borderRadius: "20px",
  },
};