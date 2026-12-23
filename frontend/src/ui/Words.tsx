import { Fragment } from "react";
/** Lesson text: `code` and **strong** only. Double backticks let a backtick be shown. */
export function Words({ children }: { children: string }) {
  return children.split(/(``.+?``|`[^`]+`|\*\*[^*]+\*\*)/).map((s, i) =>
    /^``.+``$/.test(s) ? <code key={i}>{s.slice(2, -2).trim()}</code>
    : s.length > 2 && s.startsWith("`") && s.endsWith("`") ? <code key={i}>{s.slice(1, -1)}</code>
    : s.startsWith("**") && s.endsWith("**") ? <strong key={i}>{s.slice(2, -2)}</strong>
    : <Fragment key={i}>{s}</Fragment>,
  );
}
