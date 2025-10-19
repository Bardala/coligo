import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "../components/LanguageSwitcher";

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="home-container">
      <h1>{t("home.welcome")}</h1>
      <div className="settings-card">
        <div className="settings-item">
          <span className="settings-label">🌐 {t("settings.language")}</span>
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
};

export default Home;
