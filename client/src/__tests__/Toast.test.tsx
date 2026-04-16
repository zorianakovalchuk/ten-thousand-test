import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Toast } from "../components/ui";

describe("<Toast />", () => {
  it("renders into document.body when open", () => {
    render(<Toast open message="Hello" />);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  it("auto-closes after duration", () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    render(<Toast open message="Hi" onClose={onClose} duration={10} />);
    vi.advanceTimersByTime(11);
    expect(onClose).toHaveBeenCalled();
    vi.useRealTimers();
  });
});

