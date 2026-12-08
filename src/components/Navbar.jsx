import { usePortfolio } from "../context/PortfolioContext";
import { portfolioProfiles } from "../data/portfolioData";

const navigationItems = [
  { id: "bio", label: "Perfil", labelEn: "Profile" },
  { id: "projects", label: "Proyectos", labelEn: "Projects" },
  { id: "stack", label: "Stack & estudios", labelEn: "Stack & studies" },
  { id: "value", label: "Propuesta de valor", labelEn: "Value proposition" },
  { id: "chat", label: "Contacto / IA", labelEn: "Contact / AI" }
];

export default function Navbar() {
  const { activeView, setActiveView, activeProfile, setActiveProfile, profile, language, setLanguage } =
    usePortfolio();
  const isEnglish = language === "en";

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navegación principal">
        <button
          className="navbar-brand"
          type="button"
          onClick={() => setActiveView("bio")}
          aria-label={isEnglish ? "Go to profile" : "Ir al perfil"}
        >
          <span className="navbar-mark" aria-hidden="true">&lt;/&gt;</span>
          <span>{profile.fullName}</span>
        </button>
        <div className="navbar-actions">
          <div className="profile-switch" aria-label={isEnglish ? "Choose profile" : "Elegir perfil"}>
            {portfolioProfiles.map((item) => (
              <button
                key={item.id}
                type="button"
                className={activeProfile === item.id ? "is-active" : ""}
                onClick={() => setActiveProfile(item.id)}
                title={item.fullName}
              >
                {item.id === "jesus" ? "JD" : "JG"}
              </button>
            ))}
          </div>
          <button
            className="language-sticker"
            type="button"
            onClick={() => setLanguage(isEnglish ? "es" : "en")}
            aria-label={isEnglish ? "Cambiar a español" : "Switch to English"}
            title={isEnglish ? "Español" : "English"}
          >
            {isEnglish ? "🇪🇸 ES" : "🇺🇸 EN"}
          </button>
          <div className="navbar-links">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                className={`navbar-link${activeView === item.id ? " is-active" : ""}`}
                type="button"
                onClick={() => setActiveView(item.id)}
                aria-current={activeView === item.id ? "page" : undefined}
              >
                {isEnglish ? item.labelEn : item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
