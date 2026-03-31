export default function Header() {
  return (
    <header style={styles.header}>
      <img
        src="/Profile.jpeg"
        alt="Profile"
        style={styles.image}
      />

      <div style={styles.textContainer}>
        <h1 style={styles.name}>Bhavya Sree</h1>
        <p style={styles.desc}>
          Aspiring Web Developer passionate about building real-world web applications
        </p>
      </div>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    background: "#2563eb",
    color: "white",
    padding: "20px",
  },
  image: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "3px solid white",
  },
  textContainer: {
    display: "flex",
    flexDirection: "column",
  },
  name: {
    margin: 0,
    fontSize: "24px",
  },
  desc: {
    margin: "5px 0 0 0",
    fontSize: "14px",
  },
};