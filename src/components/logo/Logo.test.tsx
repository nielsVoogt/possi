import Logo from "./Logo";
import { render } from "@testing-library/react";

describe("Logo component", () => {
  it("renders without crashing", () => {
    render(<Logo />);
  });

  it("renders logo with classname", () => {
    const rendered = render(<Logo className="yolo" />);
    const svg = rendered.container.querySelector("svg");
    expect(svg?.classList.contains("yolo")).toBe(true);
  });
});
