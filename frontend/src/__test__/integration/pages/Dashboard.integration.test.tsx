import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import Dashboard from "../../../pages/Dashboard";
import authReducer from "../../../store/authSlice";

// The manual mocks will be automatically used by Jest
// No need for jest.mock() calls if you have manual mocks

// Mock Material-UI hooks
jest.mock("@mui/material/styles", () => {
  const original = jest.requireActual("@mui/material/styles");
  return {
    ...original,
    useTheme: () => ({
      breakpoints: {
        down: () => false,
      },
      palette: {
        background: {
          default: "#f5f5f5",
        },
      },
    }),
    useMediaQuery: () => false,
  };
});

// Mock child components
jest.mock("../../../components/Sidebar/Sidebar", () => ({
  __esModule: true,
  default: ({ mobileOpen, onMobileClose }: any) => (
    <div data-testid="sidebar" data-mobile-open={mobileOpen}>
      <button data-testid="sidebar-close" onClick={onMobileClose}>
        Close
      </button>
      <nav>Sidebar Navigation</nav>
    </div>
  ),
}));

jest.mock("../../../components/Layout/Header", () => ({
  Header: ({ onMenuToggle, onLogout, username }: any) => (
    <header data-testid="header">
      <button data-testid="menu-toggle" onClick={onMenuToggle}>
        Menu
      </button>
      <button data-testid="logout-btn" onClick={onLogout}>
        Logout
      </button>
      <span data-testid="username">{username}</span>
    </header>
  ),
}));

jest.mock("../../../components/Layout/MainContent", () => ({
  MainContent: ({ children }: any) => (
    <main data-testid="main-content">{children}</main>
  ),
}));

jest.mock("../../../components/Dashboard/ExamsTime", () => ({
  ExamsTime: () => <div data-testid="exams-time">Exams</div>,
}));

jest.mock("../../../components/Dashboard/Announcements", () => ({
  Announcements: () => <div data-testid="announcements">Announcements</div>,
}));

jest.mock("../../../components/Dashboard/WhatsDue", () => ({
  WhatsDue: () => <div data-testid="whats-due">Whats Due</div>,
}));

// Mock routes
jest.mock("../../../routes/paths", () => ({
  ROUTES: {
    DASHBOARD: "/dashboard",
    ANNOUNCEMENTS: "/announcements",
  },
}));

const renderDashboard = (initialState = { isLoggedIn: true }) => {
  const store = configureStore({
    reducer: {
      auth: authReducer,
    },
    preloadedState: {
      auth: initialState,
    },
  });

  const theme = createTheme();

  return {
    store,
    ...render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <Dashboard />
        </ThemeProvider>
      </Provider>,
    ),
  };
};

describe("Dashboard Integration", () => {
  let user: ReturnType<typeof userEvent.setup>;

  beforeEach(() => {
    user = userEvent.setup();
  });

  test("renders basic dashboard structure", () => {
    renderDashboard();

    expect(screen.getByTestId("sidebar")).toBeInTheDocument();
    expect(screen.getByTestId("header")).toBeInTheDocument();
    expect(screen.getByTestId("main-content")).toBeInTheDocument();
  });

  test("shows default username", () => {
    renderDashboard();

    expect(screen.getByTestId("username")).toHaveTextContent("Talia");
  });

  test("toggles sidebar", async () => {
    renderDashboard();

    const menuButton = screen.getByTestId("menu-toggle");
    const sidebar = screen.getByTestId("sidebar");

    expect(sidebar).toHaveAttribute("data-mobile-open", "false");

    await user.click(menuButton);
    expect(sidebar).toHaveAttribute("data-mobile-open", "true");

    await user.click(menuButton);
    expect(sidebar).toHaveAttribute("data-mobile-open", "false");
  });
});
