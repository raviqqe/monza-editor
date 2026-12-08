/* @jsxImportSource @solidjs/web */

import "monza-editor/style.css";
import { Editor } from "@monza-editor/solid";
import type { JSX } from "@solidjs/web";
import { highlight } from "../../utility.js";
import styles from "./Example.module.css";

export const Example = (): JSX.Element => (
  <Editor
    class={styles.root}
    onHighlight={highlight}
    value='console.log("Hello, Solid.js!");'
  />
);
