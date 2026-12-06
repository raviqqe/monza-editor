import { render } from "@solidjs/testing-library";
import { expect, it } from "vitest";
import { Editor } from "./index.js";

it("renders", () => {
  render(() => <Editor onHighlight={(text) => text} />);
});

it("sets an identifier on a text area", () => {
  expect(
    render(() => (
      <Editor id="foo" onHighlight={(text) => text} />
    )).container.querySelector("textarea")?.id,
  ).toBe("foo");
});

it("sets no identifier on a root element", () => {
  expect(
    render(() => <Editor id="foo" onHighlight={(text) => text} />).container
      .firstElementChild?.id,
  ).toBe("");
});
