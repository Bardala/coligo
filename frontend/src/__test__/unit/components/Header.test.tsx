import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe, toHaveNoViolations } from "jest-axe";
import { Header } from "../../../components/Layout/Header";

// Extend expect with accessibility matchers
expect.extend(toHaveNoViolations);

// Mock child components
jest.mock("../../../components/LanguageSwitcher", () => ({
  LanguageSwitcher: () => (
    <div data-testid="language-switcher">Language Switcher</div>
  ),
}));

jest.mock("../../../components/Header/UserGreeting", () => ({
  UserGreeting: ({ username }: { username: string }) => (
    <div data-testid="user-greeting">Welcome {username}</div>
  ),
}));

jest.mock("../../../components/Header/SearchBar", () => ({
  SearchBar: ({ onSearch }: { onSearch: (query: string) => void }) => (
    <input
      data-testid="search-bar"
      placeholder="Search"
      onChange={(e) => onSearch(e.target.value)}
    />
  ),
}));

jest.mock("../../../components/Header/MailIcon", () => ({
  MailIcon: ({ onClick }: { onClick: () => void }) => (
    <button data-testid="mail-icon" onClick={onClick}>
      Mail
    </button>
  ),
}));

jest.mock("../../../components/Header/NotificationIcon", () => ({
  NotificationIcon: ({ onClick }: { onClick: () => void }) => (
    <button data-testid="notification-icon" onClick={onClick}>
      Notifications
    </button>
  ),
}));

jest.mock("../../../components/Header/UserPhoto", () => ({
  UserPhoto: ({ onClick }: { onClick: () => void }) => (
    <button data-testid="user-photo" onClick={onClick}>
      User Photo
    </button>
  ),
}));

// Mock Material-UI hooks
const mockUseMediaQuery = jest.fn();
jest.mock("@mui/material", () => {
  const original = jest.requireActual("@mui/material");
  return {
    ...original,
    useMediaQuery: () => mockUseMediaQuery(),
  };
});

describe("Header Component", () => {
  const mockMenuToggle = jest.fn();
  const mockLogout = jest.fn();
  let user: ReturnType<typeof userEvent.setup>;
  let consoleSpy: jest.SpyInstance;

  beforeEach(() => {
    user = userEvent.setup();
    jest.clearAllMocks();
    mockUseMediaQuery.mockReturnValue(false); // Default to desktop
    consoleSpy = jest.spyOn(console, "log").mockImplementation();
  });

  afterEach(() => {
    consoleSpy.mockRestore();
  });

  // Basic Rendering Tests
  describe("Rendering", () => {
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
  });

  // Menu Button Behavior Tests
  describe("Menu Button", () => {
    test("calls onMenuToggle when menu button is clicked", async () => {
      render(
        <Header
          title="Dashboard"
          onMenuToggle={mockMenuToggle}
          onLogout={mockLogout}
          showMenuButton={true}
        />,
      );

      const menuButton = screen.getByLabelText("open drawer");
      await user.click(menuButton);

      expect(mockMenuToggle).toHaveBeenCalledTimes(1);
    });

    test("does not show menu button when showMenuButton is false and not mobile", () => {
      render(
        <Header
          title="Dashboard"
          onMenuToggle={mockMenuToggle}
          onLogout={mockLogout}
          showMenuButton={false}
        />,
      );

      expect(screen.queryByLabelText("open drawer")).not.toBeInTheDocument();
    });

    test("shows menu button in mobile mode even when showMenuButton is false", () => {
      mockUseMediaQuery.mockReturnValue(true); // Mobile mode

      render(
        <Header
          title="Dashboard"
          onMenuToggle={mockMenuToggle}
          onLogout={mockLogout}
          showMenuButton={false}
        />,
      );

      expect(screen.getByLabelText("open drawer")).toBeInTheDocument();
    });

    test("does not show UserGreeting in mobile mode", () => {
      mockUseMediaQuery.mockReturnValue(true); // Mobile mode

      render(
        <Header
          title="Dashboard"
          onMenuToggle={mockMenuToggle}
          onLogout={mockLogout}
        />,
      );

      expect(screen.queryByTestId("user-greeting")).not.toBeInTheDocument();
    });
  });

  describe("User Interactions", () => {
    test("handles search input change and calls onSearch for each character", async () => {
      render(
        <Header
          title="Dashboard"
          onMenuToggle={mockMenuToggle}
          onLogout={mockLogout}
        />,
      );

      const searchInput = screen.getByPlaceholderText("Search");
      await user.type(searchInput, "Math");

      // Verify that onSearch was called for each character with the cumulative value
      expect(consoleSpy).toHaveBeenNthCalledWith(1, "Search query:", "M");
      expect(consoleSpy).toHaveBeenNthCalledWith(2, "Search query:", "Ma");
      expect(consoleSpy).toHaveBeenNthCalledWith(3, "Search query:", "Mat");
      expect(consoleSpy).toHaveBeenNthCalledWith(4, "Search query:", "Math");

      // Alternative: Check that it was called 4 times with any arguments
      expect(consoleSpy).toHaveBeenCalledTimes(4);
    });

    test("handles search with backspace and clear", async () => {
      render(
        <Header
          title="Dashboard"
          onMenuToggle={mockMenuToggle}
          onLogout={mockLogout}
        />,
      );

      const searchInput = screen.getByPlaceholderText("Search");

      // Type "Math" then backspace to "Ma"
      await user.type(searchInput, "Math{Backspace}{Backspace}");

      // Should have calls for: M, Ma, Mat, Math, Math, Mat
      expect(consoleSpy).toHaveBeenCalledWith("Search query:", "Ma");
    });

    test("calls click handlers for all interactive icons", async () => {
      render(
        <Header
          title="Dashboard"
          onMenuToggle={mockMenuToggle}
          onLogout={mockLogout}
        />,
      );

      // Test mail icon click
      await user.click(screen.getByTestId("mail-icon"));
      expect(consoleSpy).toHaveBeenCalledWith("Mail icon clicked");

      // Test notification icon click
      await user.click(screen.getByTestId("notification-icon"));
      expect(consoleSpy).toHaveBeenCalledWith("Notification icon clicked");

      // Test user photo click
      await user.click(screen.getByTestId("user-photo"));
      expect(consoleSpy).toHaveBeenCalledWith("User photo clicked");
    });
  });

  // Integration Test - FIXED VERSION
  describe("Integration", () => {
    test("complete user interaction flow", async () => {
      render(
        <Header
          title="Dashboard"
          onMenuToggle={mockMenuToggle}
          onLogout={mockLogout}
          showMenuButton={true}
        />,
      );

      // Open menu
      await user.click(screen.getByLabelText("open drawer"));
      expect(mockMenuToggle).toHaveBeenCalledTimes(1);

      // Type in search - check the final result
      await user.type(screen.getByPlaceholderText("Search"), "Math");
      expect(consoleSpy).toHaveBeenCalledWith("Search query:", "Math");

      // Click all interactive elements
      await user.click(screen.getByTestId("mail-icon"));
      await user.click(screen.getByTestId("notification-icon"));
      await user.click(screen.getByTestId("user-photo"));

      // Verify all calls were made
      expect(consoleSpy).toHaveBeenCalledWith("Mail icon clicked");
      expect(consoleSpy).toHaveBeenCalledWith("Notification icon clicked");
      expect(consoleSpy).toHaveBeenCalledWith("User photo clicked");
    });
  });

  // Accessibility Test
  describe("Accessibility", () => {
    test("has no accessibility violations", async () => {
      const { container } = render(
        <Header
          title="Dashboard"
          onMenuToggle={mockMenuToggle}
          onLogout={mockLogout}
        />,
      );

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    test("menu button has proper aria-label", () => {
      render(
        <Header
          title="Dashboard"
          onMenuToggle={mockMenuToggle}
          onLogout={mockLogout}
          showMenuButton={true}
        />,
      );

      expect(screen.getByLabelText("open drawer")).toBeInTheDocument();
    });
  });
});
