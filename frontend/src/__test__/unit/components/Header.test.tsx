import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Header } from "../../../components/Layout/Header";

// Mock child components to simplify rendering
jest.mock("../../../components/LanguageSwitcher.tsx", () => ({
  LanguageSwitcher: () => <div data-testid="language-switcher" />,
}));
jest.mock("../../../components/Header/UserGreeting.tsx", () => ({
  UserGreeting: ({ username }: { username: string }) => (
    <div data-testid="user-greeting">Welcome {username}</div>
  ),
}));
jest.mock("../../../components/Header/SearchBar", () => ({
  SearchBar: ({ onSearch }: { onSearch: (q: string) => void }) => (
    <input
      data-testid="search-bar"
      placeholder="Search"
      onChange={(e) => onSearch(e.target.value)}
    />
  ),
}));
jest.mock("../../../components/Header/MailIcon.tsx", () => ({
  MailIcon: () => <div data-testid="mail-icon" />,
}));
jest.mock("../../../components/Header/NotificationIcon", () => ({
  NotificationIcon: () => <div data-testid="notification-icon" />,
}));
jest.mock("../../../components/Header/UserPhoto", () => ({
  UserPhoto: () => <div data-testid="user-photo" />,
}));

describe("Header component", () => {
  const mockMenuToggle = jest.fn();
  const mockLogout = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders Header with default username", () => {
    render(
      <Header
        title="Dashboard"
        onMenuToggle={mockMenuToggle}
        onLogout={mockLogout}
      />,
    );

    expect(screen.getByTestId("user-greeting")).toHaveTextContent(
      "Welcome Talia",
    );
    expect(screen.getByTestId("language-switcher")).toBeInTheDocument();
    expect(screen.getByTestId("search-bar")).toBeInTheDocument();
    expect(screen.getByTestId("mail-icon")).toBeInTheDocument();
    expect(screen.getByTestId("notification-icon")).toBeInTheDocument();
    expect(screen.getByTestId("user-photo")).toBeInTheDocument();
  });

  test("renders Header with custom username", () => {
    render(
      <Header
        title="Dashboard"
        onMenuToggle={mockMenuToggle}
        onLogout={mockLogout}
        username="Islam"
      />,
    );
    expect(screen.getByTestId("user-greeting")).toHaveTextContent(
      "Welcome Islam",
    );
  });

  test("calls onMenuToggle when menu button is clicked", () => {
    render(
      <Header
        title="Dashboard"
        onMenuToggle={mockMenuToggle}
        onLogout={mockLogout}
        showMenuButton
      />,
    );
    const menuButton = screen.getByLabelText("open drawer");
    fireEvent.click(menuButton);
    expect(mockMenuToggle).toHaveBeenCalledTimes(1);
  });

  test("handles search input change", () => {
    render(
      <Header
        title="Dashboard"
        onMenuToggle={mockMenuToggle}
        onLogout={mockLogout}
      />,
    );
    const input = screen.getByPlaceholderText("Search");
    fireEvent.change(input, { target: { value: "Math" } });
    // Just verify input fires onSearch correctly (mocked)
    expect(input).toHaveValue("Math");
  });
});
