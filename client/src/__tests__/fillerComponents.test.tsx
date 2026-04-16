import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { FillerHero } from "../pages/components/FillerHero";
import { FillerThankYou } from "../pages/components/FillerThankYou";

describe("Filler components", () => {
  it("FillerHero renders title/description", () => {
    render(
      <MemoryRouter>
        <FillerHero title="Form A" description="Desc" />
      </MemoryRouter>
    );
    expect(screen.getByText("Form A")).toBeInTheDocument();
    expect(screen.getByText("Desc")).toBeInTheDocument();
  });

  it("FillerThankYou renders message", () => {
    render(
      <MemoryRouter>
        <FillerThankYou message="Saved" onSubmitAnother={() => {}} />
      </MemoryRouter>
    );
    expect(screen.getByText("Thank you!")).toBeInTheDocument();
    expect(screen.getByText("Saved")).toBeInTheDocument();
  });
});

