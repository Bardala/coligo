// Settings.tsx
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "../components/LanguageSwitcher";

export const Settings = () => {
  const { t } = useTranslation();

  return (
    <div className="settings-container">
      <h2 className="settings-title">⚙️ {t("settings.title")}</h2>

      <div className="settings-card">
        <div className="settings-item">
          <span className="settings-label">🌐 {t("settings.language")}</span>
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
};
