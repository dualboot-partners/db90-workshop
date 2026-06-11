import { render } from "@/utils/test-utils";
import Divider from "./Divider";

describe("Divider", () => {
  it("should render successfully", () => {
    const { baseElement } = render(<Divider />);
    expect(baseElement).toBeTruthy();
  });

  it("should render a div with correct className", () => {
    const { container } = render(<Divider />);
    const div = container.querySelector("div");
    expect(div).toHaveClass("mb-4 mt-4 h-[1px] w-full bg-slate-200");
  });

  it("should render as a visual divider", () => {
    const { container } = render(<Divider />);
    const divider = container.querySelector("div");
    expect(divider).toHaveClass("h-[1px]");
    expect(divider).toHaveClass("w-full");
  });

  it("accepts a custom className for spacing", () => {
    const { container } = render(<Divider className="my-2" />);
    const divider = container.querySelector("div");
    expect(divider).toHaveClass("my-2");
    expect(divider).not.toHaveClass("mb-4");
  });
});
