import { usePortfolio } from "../context/PortfolioContext";

export default function Footer() {
  const { profile, language } = usePortfolio();
  const isEnglish = language === "en";

  return (
    <footer style={styles.footer}>
      <p>
        <strong>{profile.fullName}</strong> — {isEnglish ? "Software Developer" : "Desarrollador de Software"}
      </p>
      <p style={styles.sub}>
        {isEnglish
          ? "Software Development Final Project · React + Context API + AI Integration · 2026"
          : "Proyecto Final de Desarrollo de Software · Arquitectura React + Context API + Integración IA · 2026"}
      </p>
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "3rem",
    padding: "1.5rem 2rem",
    backgroundColor: "#0f172a",
    color: "#94a3b8",
    textAlign: "center",
    borderTop: "1px solid #1e293b"
  },
  sub: { fontSize: "0.85rem", marginTop: "0.3rem" }
};