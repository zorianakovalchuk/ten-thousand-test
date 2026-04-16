import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HomeHeader } from "../pages/components/HomeHeader";
import { HomeStates } from "../pages/components/HomeStates";

describe("Home page components", () => {
  it("HomeHeader renders CTA", () => {
    render(
      <MemoryRouter>
        <HomeHeader />
      </MemoryRouter>
    );
    expect(screen.getByText("My Forms")).toBeInTheDocument();
    expect(screen.getByText("Create New Form")).toBeInTheDocument();
  });

  it("HomeStates shows empty state when no forms", () => {
    render(
      <MemoryRouter>
        <HomeStates isLoading={false} isError={false} error={null} hasForms={false} />
      </MemoryRouter>
    );
    expect(screen.getByText("No forms yet. Create one to get started.")).toBeInTheDocument();
  });
});

