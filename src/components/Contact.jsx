export default function Contact() {
  return (
    <section style={styles.section}>
      <h2>Contact</h2>

      <p>Email: bhavyasreethiran23@email.com</p>

      <p>
        GitHub:
        <a
          href="https://github.com/bhavyasreethiran23"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          github.com/bhavyasreethiran23
        </a>
      </p>

      <p>
        LinkedIn:
        <a
          href="https://linkedin.com/in/bhavya-sree-thirandasu-726a19349"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          linkedin.com/in/bhavya-sree-thirandasu-726a19349
        </a>
      </p>
    </section>
  );
}

const styles = {
  section: {
    padding: "40px",
    textAlign: "center",
    background: "#2563eb",
    color: "white",
  },
  link: {
    color: "#93c5fd",
    marginLeft: "5px",
    textDecoration: "none",
  },
};