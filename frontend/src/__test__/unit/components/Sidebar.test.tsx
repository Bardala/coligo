import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Sidebar } from "../../../components/Sidebar/Sidebar";

// ---- Mock child components to isolate Sidebar ----
jest.mock("../../../components/Sidebar/Logo.tsx", () => ({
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
    <ul data-testid="sidebar-menu">
      {items.map((item) => (
        <li key={item.path} onClick={onItemClick}>
          {item.text}
        </li>
      ))}
      <div data-testid="is-mobile">{String(isMobile)}</div>
    </ul>
  ),
}));

// ---- Mock external hooks (useTranslation, useMediaQuery) ----
jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key, // return translation keys as text
  }),
}));

// We'll mock Material-UI's useMediaQuery manually in each test
const mockUseMediaQuery = jest.fn();
jest.mock("@mui/material", () => {
  const original = jest.requireActual("@mui/material");
  return {
    ...original,
    useMediaQuery: (query: string) => mockUseMediaQuery(query),
  };
});

describe("Sidebar component", () => {
  const mockOnMobileClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders sidebar with all menu items", () => {
    mockUseMediaQuery.mockReturnValue(false); // Desktop mode
    render(<Sidebar mobileOpen={false} onMobileClose={mockOnMobileClose} />);

    // Expect Logo and SidebarMenu to appear
    expect(screen.getByTestId("logo")).toBeInTheDocument();
    expect(screen.getByTestId("sidebar-menu")).toBeInTheDocument();

    // Expect menu items based on translation keys
    const expectedKeys = [
      "sidebar.dashboard",
      "sidebar.schedule",
      "sidebar.courses",
      "sidebar.gradebook",
      "sidebar.performance",
      "sidebar.announcements",
    ];

    expectedKeys.forEach((key) => {
      expect(screen.getByText(key)).toBeInTheDocument();
    });
  });

  test("calls onMobileClose when a menu item is clicked (mobile mode)", () => {
    mockUseMediaQuery.mockReturnValue(true); // Mobile mode
    render(<Sidebar mobileOpen={true} onMobileClose={mockOnMobileClose} />);

    const menu = screen.getByTestId("sidebar-menu");
    // eslint-disable-next-line testing-library/no-node-access
    const firstItem = menu.querySelector("li");
    expect(firstItem).toBeTruthy();

    if (firstItem) {
      fireEvent.click(firstItem);
    }

    expect(mockOnMobileClose).toHaveBeenCalledTimes(1);
  });

  test("renders in mobile mode when useMediaQuery is true", () => {
    mockUseMediaQuery.mockReturnValue(true);
    render(<Sidebar mobileOpen={true} onMobileClose={mockOnMobileClose} />);

    expect(screen.getByTestId("is-mobile")).toHaveTextContent("true");
  });

  test("renders in desktop mode when useMediaQuery is false", () => {
    mockUseMediaQuery.mockReturnValue(false);
    render(<Sidebar mobileOpen={false} onMobileClose={mockOnMobileClose} />);

    expect(screen.getByTestId("is-mobile")).toHaveTextContent("false");
  });
});
