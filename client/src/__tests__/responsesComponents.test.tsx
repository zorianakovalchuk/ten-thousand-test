import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ResponsesEmpty } from "../pages/components/ResponsesEmpty";
import { ResponsesHeader } from "../pages/components/ResponsesHeader";

describe("Responses components", () => {
  it("ResponsesEmpty renders message", () => {
    render(<ResponsesEmpty />);
    expect(screen.getByText("No responses yet.")).toBeInTheDocument();
  });

  it("ResponsesHeader renders title and export button", () => {
    render(
      <MemoryRouter>
        <ResponsesHeader
          title="T"
          description="D"
          total={2}
          formId="f1"
          canExport
          onExport={() => {}}
        />
      </MemoryRouter>
    );
    expect(screen.getByText("T")).toBeInTheDocument();
    expect(screen.getByText("Export CSV")).toBeInTheDocument();
  });
});

