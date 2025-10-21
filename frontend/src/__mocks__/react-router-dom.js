// Mock for react-router-dom
const React = require("react");

const useNavigate = () => jest.fn();
const useLocation = () => ({ pathname: "/dashboard" });

const Navigate = ({ to }) =>
  React.createElement("div", null, `Navigate to ${to}`);
const Link = ({ children, to, ...props }) =>
  React.createElement("a", { href: to, ...props }, children);

const Routes = ({ children }) => React.createElement("div", null, children);
const Route = ({ element }) => element;

module.exports = {
  useNavigate,
  useLocation,
  Navigate,
  Link,
  Routes,
  Route,
  BrowserRouter: ({ children }) => React.createElement("div", null, children),
  HashRouter: ({ children }) => React.createElement("div", null, children),
  MemoryRouter: ({ children }) => React.createElement("div", null, children),
};
