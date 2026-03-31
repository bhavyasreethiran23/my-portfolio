export default function Projects() {
  return (
    <section style={styles.section}>
      <h2>Projects</h2>

      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>Driver Drowsiness Detection</h3>
          <p>Detects driver fatigue using OpenCV.</p>
        </div>

        <div style={styles.card}>
          <h3>Moringa And Papaya Leaf Disease Detection </h3>
          <p>This application says wheather leaf is diseased or healthy.</p>
        </div>
       
      </div>
       <div style={styles.card}>
          <h3>Dietary Navigator</h3>
          <p>This application guides the user a healthy diet plan.</p>
        </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "40px",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  card: {
    padding: "20px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
};