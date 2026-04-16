import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Text } from "../components/ui";

describe("<Text />", () => {
  it("renders with variant classes", () => {
    render(<Text variant="pageTitle">Hello</Text>);
    const el = screen.getByText("Hello");
    expect(el.tagName.toLowerCase()).toBe("h1");
    expect(el.className).toContain("text-2xl");
  });

  it("allows overriding element tag", () => {
    render(
      <Text variant="sectionTitle" as="p">
        Section
      </Text>
    );
    const el = screen.getByText("Section");
    expect(el.tagName.toLowerCase()).toBe("p");
  });
});

