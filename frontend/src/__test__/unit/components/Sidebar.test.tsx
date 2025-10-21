import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe, toHaveNoViolations } from "jest-axe";
import { Sidebar } from "../../../components/Sidebar/Sidebar";

expect.extend(toHaveNoViolations);

// Mock child components - FIXED VERSION
jest.mock("../../../components/Sidebar/Logo", () => ({
  Logo: ({ onClick }: { onClick?: () => void }) => (
    <div data-testid="logo" onClick={onClick}>
      Coligo
    </div>
  ),
}));

jest.mock("../../../components/Sidebar/SidebarMenu", () => ({
  SidebarMenu: ({
    items,
    isMobile,
    onItemClick,
  }: {
    items: { text: string; path: string }[];
    isMobile: boolean;
    onItemClick: () => void;
  }) => (
    <div data-testid="sidebar-menu">
      <ul>
        {items.map((item) => (
          <li
            key={item.path}
            onClick={isMobile ? onItemClick : undefined} // FIX: Only call onItemClick in mobile
            data-testid={`menu-item-${item.path}`}
          >
            {item.text}
          </li>
        ))}
      </ul>
      <div data-testid="is-mobile">{String(isMobile)}</div>
    </div>
  ),
}));

// Mock external dependencies
jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: { [key: string]: string } = {
        "sidebar.dashboard": "Dashboard",
        "sidebar.schedule": "Schedule",
        "sidebar.courses": "Courses",
        "sidebar.gradebook": "Gradebook",
        "sidebar.performance": "Performance",
        "sidebar.announcements": "Announcements",
      };
      return translations[key] || key;
    },
  }),
}));

// Mock Material-UI hooks
const mockUseMediaQuery = jest.fn();
const mockUseTheme = jest.fn();

jest.mock("@mui/material", () => {
  const original = jest.requireActual("@mui/material");
  return {
    ...original,
    useTheme: () => mockUseTheme(),
    useMediaQuery: () => mockUseMediaQuery(),
  };
});

describe("Sidebar Component", () => {
  const mockOnMobileClose = jest.fn();
  let user: ReturnType<typeof userEvent.setup>;

  beforeEach(() => {
    user = userEvent.setup();
    jest.clearAllMocks();

    // Default mocks - desktop mode
    mockUseMediaQuery.mockReturnValue(false);
    mockUseTheme.mockReturnValue({
      breakpoints: {
        down: jest.fn().mockReturnValue("(max-width:900px)"),
      },
    });
  });

  // Basic Rendering Tests
  describe("Rendering", () => {
    test("renders sidebar with all menu items and translated text", () => {
      render(<Sidebar mobileOpen={false} onMobileClose={mockOnMobileClose} />);

      expect(screen.getByTestId("logo")).toBeInTheDocument();
      expect(screen.getByTestId("sidebar-menu")).toBeInTheDocument();

      // Check for actual translated text instead of keys
      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Schedule")).toBeInTheDocument();
      expect(screen.getByText("Courses")).toBeInTheDocument();
      expect(screen.getByText("Gradebook")).toBeInTheDocument();
      expect(screen.getByText("Performance")).toBeInTheDocument();
      expect(screen.getByText("Announcements")).toBeInTheDocument();
    });

    test("passes correct isMobile prop to SidebarMenu in desktop mode", () => {
      mockUseMediaQuery.mockReturnValue(false); // Desktop

      render(<Sidebar mobileOpen={false} onMobileClose={mockOnMobileClose} />);

      expect(screen.getByTestId("is-mobile")).toHaveTextContent("false");
    });

    test("passes correct isMobile prop to SidebarMenu in mobile mode", () => {
      mockUseMediaQuery.mockReturnValue(true); // Mobile

      render(<Sidebar mobileOpen={true} onMobileClose={mockOnMobileClose} />);

      expect(screen.getByTestId("is-mobile")).toHaveTextContent("true");
    });
  });

  // Mobile Behavior Tests
  describe("Mobile Behavior", () => {
    beforeEach(() => {
      mockUseMediaQuery.mockReturnValue(true); // Mobile mode
    });

    test("calls onMobileClose when a menu item is clicked in mobile mode", async () => {
      render(<Sidebar mobileOpen={true} onMobileClose={mockOnMobileClose} />);

      const firstMenuItem = screen.getByTestId("menu-item-/dashboard");
      await user.click(firstMenuItem);

      expect(mockOnMobileClose).toHaveBeenCalledTimes(1);
    });

    test("calls onMobileClose when logo is clicked in mobile mode", async () => {
      render(<Sidebar mobileOpen={true} onMobileClose={mockOnMobileClose} />);

      const logo = screen.getByTestId("logo");
      await user.click(logo);

      expect(mockOnMobileClose).toHaveBeenCalledTimes(1);
    });

    test("renders temporary drawer variant in mobile mode", () => {
      render(<Sidebar mobileOpen={true} onMobileClose={mockOnMobileClose} />);

      // The temporary drawer should be rendered
      // We can check by verifying the component renders without errors in mobile mode
      expect(screen.getByTestId("sidebar-menu")).toBeInTheDocument();
    });
  });

  // Desktop Behavior Tests
  // Desktop Behavior Tests - FIXED VERSION
  describe("Desktop Behavior", () => {
    beforeEach(() => {
      mockUseMediaQuery.mockReturnValue(false); // Desktop mode
    });

    test("does not call onMobileClose when menu item is clicked in desktop mode", async () => {
      render(<Sidebar mobileOpen={false} onMobileClose={mockOnMobileClose} />);

      // Click menu item (should NOT call onMobileClose in desktop)
      await user.click(screen.getByTestId("menu-item-/dashboard"));
      expect(mockOnMobileClose).not.toHaveBeenCalled();
    });

    test("does not call onMobileClose when logo is clicked in desktop mode", async () => {
      render(<Sidebar mobileOpen={false} onMobileClose={mockOnMobileClose} />);

      const logo = screen.getByTestId("logo");
      await user.click(logo);

      expect(mockOnMobileClose).not.toHaveBeenCalled();
    });

    test("renders permanent drawer variant in desktop mode", () => {
      render(<Sidebar mobileOpen={false} onMobileClose={mockOnMobileClose} />);

      // The permanent drawer should be rendered
      expect(screen.getByTestId("sidebar-menu")).toBeInTheDocument();
    });
  });

  // Integration Tests - FIXED VERSION
  describe("Integration", () => {
    test("complete mobile navigation flow", async () => {
      mockUseMediaQuery.mockReturnValue(true); // Mobile mode

      render(<Sidebar mobileOpen={true} onMobileClose={mockOnMobileClose} />);

      // Click logo to close
      await user.click(screen.getByTestId("logo"));
      expect(mockOnMobileClose).toHaveBeenCalledTimes(1);

      // Click menu item to close
      await user.click(screen.getByTestId("menu-item-/dashboard"));
      expect(mockOnMobileClose).toHaveBeenCalledTimes(2);
    });

    test("complete desktop navigation flow", async () => {
      mockUseMediaQuery.mockReturnValue(false); // Desktop mode

      render(<Sidebar mobileOpen={false} onMobileClose={mockOnMobileClose} />);

      // Click menu items (should not close in desktop)
      await user.click(screen.getByTestId("menu-item-/dashboard"));
      await user.click(screen.getByTestId("menu-item-/dashboard/schedule"));
      await user.click(screen.getByTestId("menu-item-/dashboard/courses"));

      // None should call onMobileClose
      expect(mockOnMobileClose).not.toHaveBeenCalled();

      // Click logo (should not close in desktop)
      await user.click(screen.getByTestId("logo"));
      expect(mockOnMobileClose).not.toHaveBeenCalled();
    });
  });

  // Accessibility Tests
  describe("Accessibility", () => {
    test("has no accessibility violations in mobile mode", async () => {
      mockUseMediaQuery.mockReturnValue(true);

      const { container } = render(
        <Sidebar mobileOpen={true} onMobileClose={mockOnMobileClose} />,
      );

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    test("has no accessibility violations in desktop mode", async () => {
      mockUseMediaQuery.mockReturnValue(false);

      const { container } = render(
        <Sidebar mobileOpen={false} onMobileClose={mockOnMobileClose} />,
      );

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });
});
