import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { ExamsTime } from "../../../../components/Dashboard/ExamsTime";

// ---- Mock translation ----
jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("ExamsTime Component", () => {
  test("renders the title, subtitle, quote, and button", () => {
    render(<ExamsTime />);

    // Check that all main text elements appear
    expect(screen.getByText("dashboard.examsTime.title")).toBeInTheDocument();
    expect(
      screen.getByText("dashboard.examsTime.subtitle"),
    ).toBeInTheDocument();
    expect(screen.getByText("dashboard.examsTime.quote")).toBeInTheDocument();

    // Button text
    const button = screen.getByText("dashboard.examsTime.button");
    expect(button).toBeInTheDocument();
    expect(button.tagName).toBe("BUTTON");
  });

  test("renders button with correct label", () => {
    render(<ExamsTime />);
    const button = screen.getByRole("button", {
      name: "dashboard.examsTime.button",
    });
    expect(button).toBeInTheDocument();
  });

  test("renders two main Grid sections (text and illustration)", () => {
    render(<ExamsTime />);

    // There should be at least two main grid sections
    const grids = screen.getAllByRole("generic"); // 'Box' and 'Grid' render as <div>
    expect(grids.length).toBeGreaterThan(2);
  });

  test("button is clickable (simulates user click)", () => {
    render(<ExamsTime />);

    const button = screen.getByText("dashboard.examsTime.button");
    fireEvent.click(button);

    // No action, but we ensure no crash occurs
    expect(button).toBeInTheDocument();
  });
});
