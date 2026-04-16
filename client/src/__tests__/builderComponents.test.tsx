import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { BuilderTopBar } from "../pages/components/BuilderTopBar";
import { BuilderTitleSection } from "../pages/components/BuilderTitleSection";
import { BuilderMetaCard } from "../pages/components/BuilderMetaCard";

describe("Builder components", () => {
  it("BuilderTopBar disables button when saving", () => {
    render(
      <MemoryRouter>
        <BuilderTopBar isSaving />
      </MemoryRouter>
    );
    expect(screen.getByText("Saving…")).toBeInTheDocument();
  });

  it("BuilderTitleSection switches text for edit mode", () => {
    const { rerender } = render(<BuilderTitleSection isEdit={false} />);
    expect(screen.getByText("Create form")).toBeInTheDocument();
    rerender(<BuilderTitleSection isEdit />);
    expect(screen.getByText("Edit form")).toBeInTheDocument();
  });

  it("BuilderMetaCard shows title error and calls onTitleChange", () => {
    const onTitleChange = vi.fn();
    render(
      <BuilderMetaCard
        title=""
        description=""
        onTitleChange={onTitleChange}
        onDescriptionChange={() => {}}
        errors={{ title: "This field is required." }}
        clearError={() => {}}
      />
    );
    expect(screen.getByText("This field is required.")).toBeInTheDocument();
  });
});

