import { render } from "@solidjs/testing-library";
import { expect, it } from "vitest";
import { Editor } from "./index.js";

it("renders", () => {
  render(() => <Editor onHighlight={(text) => text} />);
});

it("sets an identifier only on a text area", () => {
  const { container } = render(() => (
    <Editor id="foo" onHighlight={(text) => text} />
  ));

  expect(container.querySelector("textarea")?.id).toBe("foo");
  expect(container.firstElementChild?.hasAttribute("id")).toBe(false);
});
