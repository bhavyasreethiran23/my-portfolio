export default function Profile() {
  return (
    <section style={styles.section}>
      

      <h2>About Me</h2>
      <p>I am a motivated and detail-oriented developer with a passion for building efficient and scalable applications. I have hands-on experience in web development and enjoy exploring AI-based solutions..</p>
    </section>
  );
}

const styles = {
  section: {
    padding: "40px",
    textAlign: "center",
  },
  image: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "4px solid #2563eb",
  },
};