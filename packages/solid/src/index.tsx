import type { JSX } from "@solidjs/web";
import { initialize, type RenderOptions, styles } from "monza-editor";
import { onSettled } from "solid-js";

interface Props extends Omit<RenderOptions, "highlight"> {
  class?: string;
  id?: string;
  onHighlight: RenderOptions["highlight"];
}

export const Editor = (props: Props): JSX.Element => {
  let textarea: HTMLTextAreaElement | undefined;
  let pre: HTMLPreElement | undefined;
  let code: HTMLElement | undefined;

  onSettled(() => {
    if (textarea && pre && code) {
      initialize({
        ...props,
        code,
        highlight: props.onHighlight,
        pre,
        textarea,
      });
    }
  });

  return (
    <div class={`${styles.root} ${props.class}`}>
      <textarea
        class={styles.textarea}
        defaultValue={props.value}
        id={props.id}
        ref={textarea}
      />
      <pre class={styles.pre} ref={pre}>
        <code class={styles.code} ref={code} />
      </pre>
    </div>
  );
};
