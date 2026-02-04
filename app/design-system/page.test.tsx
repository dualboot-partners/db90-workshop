import { render } from "@/utils/test-utils";
import { redirect } from "next/navigation";
import DesignSystemPage from "./page";

jest.mock("next/navigation", () => ({
  redirect: jest.fn()
}));

describe("DesignSystemPage", () => {
  it("calls redirect to /design-system/index.html", () => {
    render(<DesignSystemPage />);
    expect(redirect).toHaveBeenCalledWith("/design-system/index.html");
  });
});
