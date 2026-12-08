import { render } from "@solidjs/testing-library";
import { createSignal, flush } from "solid-js";
import { expect, it } from "vitest";
import { Editor } from "./index.js";

it("renders", () => {
  render(() => <Editor onHighlight={(text) => text} />);
});

it("renders a value", () => {
  const { container } = render(() => (
    <Editor onHighlight={(text) => text} value="foo" />
  ));

  expect(container.querySelector("textarea")?.value).toBe("foo");
});

it("sets an identifier only on a text area", () => {
  const { container } = render(() => (
    <Editor id="foo" onHighlight={(text) => text} />
  ));

  expect(container.querySelector("textarea")?.id).toBe("foo");
  expect(container.firstElementChild?.hasAttribute("id")).toBe(false);
});

it("keeps text on a class change", () => {
  const [name, setName] = createSignal("foo");
  const { container } = render(() => (
    <Editor class={name()} onHighlight={(text) => text} value="foo" />
  ));
  const textarea = container.querySelector("textarea");

  if (!textarea) {
    throw new Error("textarea not found");
  }

  textarea.value = "bar";
  setName("baz");
  flush();

  expect(container.firstElementChild?.classList.contains("baz")).toBe(true);
  expect(textarea.value).toBe("bar");
});
