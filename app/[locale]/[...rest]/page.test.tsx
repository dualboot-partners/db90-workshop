import { notFound } from "next/navigation";
import CatchAllPage from "./page";

jest.mock("next/navigation", () => ({
  notFound: jest.fn()
}));

describe("CatchAllPage", () => {
  it("calls notFound function", () => {
    CatchAllPage();
    expect(notFound).toHaveBeenCalled();
  });
});
