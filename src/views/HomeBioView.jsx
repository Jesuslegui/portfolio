import { usePortfolio } from "../context/PortfolioContext";
import Footer from "../components/Footer";

export default function HomeBioView() {
  const { setActiveView, profile, language } = usePortfolio();
  const isEnglish = language === "en";
  const displayedRole = isEnglish ? profile.roleEn ?? profile.role : profile.role;
  const ageText = profile.age ? ` · ${profile.age} ${isEnglish ? "years" : "años"}` : "";

  return (
    <div>
      <section style={styles.banner}>
        <img
          src={profile.avatar}
          alt={profile.fullName}
          style={styles.avatar}
        />
        <div>
          <span style={styles.pill}>{isEnglish ? "Available for software projects" : "Disponible para proyectos de software"}</span>
          <h1 style={styles.title}>{profile.fullName}</h1>
          <h2 style={styles.subtitle}>
            {displayedRole}{ageText}
          </h2>
          <p style={styles.desc}>{isEnglish
            ? "Building reliable software, clean architectures and data-driven solutions."
            : profile.tagline}</p>

          {/* 2 Botones Call To Action obligatorios */}
          <div style={styles.ctaGroup}>
            <button
              style={styles.primaryCta}
              onClick={() => setActiveView("projects")}
            >
              {isEnglish ? "Explore Projects (15)" : "Explorar Proyectos (15)"}
            </button>
            <button
              style={styles.secondaryCta}
              onClick={() => setActiveView("chat")}
            >
              {isEnglish ? "Contact / Talk to AI" : "Contactar / Hablar con mi IA"}
            </button>
          </div>
        </div>
      </section>

      {/* Sección Biografía (3 elementos) */}
      <section style={styles.section}>
        <h2>{isEnglish ? "Biography & Professional Profile" : "Biografía y Perfil Profesional"}</h2>
        <div style={styles.grid}>
          {(profile.id === "jackeline"
            ? [
                {
                  title: isEnglish ? "Software Profile" : "Perfil de Software",
                  detail: isEnglish
                    ? "Developer from the software development team, focused on learning and delivering complete solutions."
                    : "Integrante del proyecto de desarrollo de software, enfocada en el aprendizaje y la entrega de soluciones completas."
                },
                {
                  title: isEnglish ? "Academic Training" : "Formación Académica",
                  detail: isEnglish
                    ? "Student of Information Systems Technology at the Antonio José Camacho University Institution."
                    : "Estudiante de Tecnología en Sistemas de Información en la Institución Universitaria Antonio José Camacho."
                },
                {
                  title: isEnglish ? "Teamwork" : "Trabajo en Equipo",
                  detail: isEnglish
                    ? "Collaborates on requirements analysis, interface development, testing and final project documentation."
                    : "Participa en el análisis de requerimientos, desarrollo de interfaces, pruebas y documentación del proyecto final."
                }
              ]
            : [
                {
                  title: "Enfoque Backend & Datos",
                  detail: "Especializado en lógica de servidor, diseño de bases de datos relacionales y construcción de APIs RESTful de alto rendimiento."
                },
                {
                  title: "Formación Académica",
                  detail: "Estudiante de Tecnología en Sistemas de Información en la Institución Universitaria Antonio José Camacho."
                },
                {
                  title: "Resolución de Problemas Reales",
                  detail: "Experiencia integrando seguridad, estructuras de datos optimizadas y control de calidad en software."
                }
              ]).map((item, idx) => (
            <article key={idx} style={styles.card}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Sección Redes Sociales (mínimo 2) */}
      <section style={styles.section}>
        <h2>{isEnglish ? "Professional Networks & Repositories" : "Redes Profesionales y Repositorios"}</h2>
        <div style={styles.socialRow}>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            style={styles.socialLink}
          >
            GitHub @{profile.id === "jesus" ? "Jesuslegui" : "jackelinegarcia0426"} ↗
          </a>
          {profile.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              style={styles.socialLink}
            >
              LinkedIn ↗
            </a>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

const styles = {
  banner: {
    display: "flex",
    alignItems: "center",
    gap: "2rem",
    padding: "3rem 2rem",
    background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    color: "#f8fafc",
    borderRadius: "12px",
    flexWrap: "wrap"
  },
  avatar: {
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    border: "3px solid #38bdf8",
    objectFit: "cover"
  },
  pill: {
    backgroundColor: "#1d4ed8",
    padding: "0.25rem 0.75rem",
    borderRadius: "999px",
    fontSize: "0.8rem"
  },
  title: { fontSize: "2rem", margin: "0.5rem 0 0.2rem" },
  subtitle: { fontSize: "1.15rem", color: "#38bdf8", margin: "0 0 0.75rem" },
  desc: { maxWidth: "650px", color: "#cbd5e1", lineHeight: 1.5 },
  ctaGroup: { display: "flex", gap: "1rem", marginTop: "1.25rem", flexWrap: "wrap" },
  primaryCta: {
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "0.75rem 1.25rem",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  secondaryCta: {
    backgroundColor: "transparent",
    color: "#38bdf8",
    border: "1px solid #38bdf8",
    padding: "0.75rem 1.25rem",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  section: { marginTop: "2.5rem" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "1rem",
    marginTop: "1rem"
  },
  card: {
    backgroundColor: "#1e293b",
    color: "#f8fafc",
    padding: "1.25rem",
    borderRadius: "10px",
    border: "1px solid #334155"
  },
  socialRow: { display: "flex", gap: "1rem", marginTop: "1rem", flexWrap: "wrap" },
  socialLink: {
    backgroundColor: "#0f172a",
    color: "#38bdf8",
    padding: "0.75rem 1.25rem",
    borderRadius: "8px",
    textDecoration: "none",
    border: "1px solid #334155",
    fontWeight: "600"
  }
};