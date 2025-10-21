// Mock for react-i18next
const React = require("react");

const useTranslation = () => ({
  t: (key) => {
    const translations = {
      "dashboard.title": "Dashboard",
      "sidebar.dashboard": "Dashboard",
      "sidebar.schedule": "Schedule",
      "sidebar.courses": "Courses",
      "sidebar.gradebook": "Gradebook",
      "sidebar.performance": "Performance",
      "sidebar.announcements": "Announcements",
    };
    return translations[key] || key;
  },
  i18n: {
    changeLanguage: () => Promise.resolve(),
    language: "en",
  },
});

module.exports = {
  useTranslation,
  I18nextProvider: ({ children }) =>
    React.createElement(React.Fragment, null, children),
};
