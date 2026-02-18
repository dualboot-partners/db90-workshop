import RootLayout from "./layout";

// Mock the Providers component
jest.mock("@/context/providers", () => ({
  Providers: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="providers-wrapper">{children}</div>
  )
}));

// Mock Next.js font
jest.mock("next/font/google", () => ({
  Inter: () => ({
    className: "font-inter"
  })
}));

describe("RootLayout", () => {
  it("renders with correct structure", () => {
    // Since RootLayout returns an HTML element, we can't use standard RTL render
    // Instead, we'll test by calling the component and inspecting the returned JSX
    const result = RootLayout({
      children: <div data-testid="child">Test Child</div>
    });

    expect(result.type).toBe("html");
    expect(result.props.lang).toBe("en");
    expect(result.props.suppressHydrationWarning).toBe(true);
  });

  it("includes required head elements", () => {
    const result = RootLayout({ children: <div>Test</div> });
    const [head] = result.props.children;

    expect(head.type).toBe("head");

    // Check for meta charset
    const metaTag = head.props.children[0];
    expect(metaTag.type).toBe("meta");
    expect(metaTag.props.charSet).toBe("utf-8");

    // Check for favicon
    const linkTag = head.props.children[1];
    expect(linkTag.type).toBe("link");
    expect(linkTag.props.rel).toBe("icon");
    expect(linkTag.props.href).toBe("/assets/images/favicon.png");

    // Check for dark mode script
    const scriptTag = head.props.children[2];
    expect(scriptTag.type).toBe("script");
    expect(scriptTag.props.dangerouslySetInnerHTML.__html).toContain(
      "localStorage.theme"
    );
  });

  it("applies correct body classes", () => {
    const result = RootLayout({ children: <div>Test</div> });
    const [, body] = result.props.children;

    expect(body.type).toBe("body");
    expect(body.props.className).toContain("font-inter");
    expect(body.props.className).toContain("overflow-y-scroll-auto");
    expect(body.props.className).toContain("font-base");
    expect(body.props.className).toContain("antialiased");
  });

  it("wraps children with Providers", () => {
    const testChild = <div data-testid="test-child">Test Content</div>;
    const result = RootLayout({ children: testChild });
    const [, body] = result.props.children;

    const providers = body.props.children;
    expect(providers.type.name).toBe("Providers");

    // Providers now renders [<Toaster />, children] — verify the Toaster
    // is first and the passed children follow it
    const [toaster, passedChildren] = providers.props.children;
    expect(toaster.type.render.name).toBe("Toaster");
    expect(passedChildren).toBe(testChild);
  });

  it("handles null children", () => {
    const result = RootLayout({ children: null });
    const [, body] = result.props.children;

    const providers = body.props.children;
    const [toaster, passedChildren] = providers.props.children;
    expect(toaster.type.render.name).toBe("Toaster");
    expect(passedChildren).toBe(null);
  });

  it("handles multiple children", () => {
    const children = (
      <>
        <div>Child 1</div>
        <div>Child 2</div>
      </>
    );
    const result = RootLayout({ children });
    const [, body] = result.props.children;

    const providers = body.props.children;
    const [toaster, passedChildren] = providers.props.children;
    expect(toaster.type.render.name).toBe("Toaster");
    expect(passedChildren).toBe(children);
  });
});
