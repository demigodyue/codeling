import { closeBrackets, closeBracketsKeymap } from "@codemirror/autocomplete";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { bracketMatching, indentOnInput, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { Compartment, EditorState, Prec, StateEffect, StateField } from "@codemirror/state";
import { Decoration, type DecorationSet, drawSelection, EditorView, highlightActiveLine, keymap, lineNumbers } from "@codemirror/view";
import { classHighlighter } from "@lezer/highlight";
import { useEffect, useRef } from "react";
import { type Lang, pathInfo } from "../content";
import { loadSyntax, syntax } from "./syntax";

const setBad = StateEffect.define<number | undefined>();
const badLine = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(marks, tr) {
    if (tr.docChanged) marks = Decoration.none;
    for (const e of tr.effects)
      if (e.is(setBad)) {
        const n = e.value;
        marks = n && n >= 1 && n <= tr.state.doc.lines ? Decoration.set([Decoration.line({ class: "cm-bad" }).range(tr.state.doc.line(n).from)]) : Decoration.none;
      }
    return marks;
  },
  provide: (f) => EditorView.decorations.from(f),
});
export default function Editor({ value, lang, onChange, onRun, bad, label }: { value: string; lang: Lang; onChange: (v: string) => void; onRun: () => void; bad?: number; label: string }) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView>(null);
  const latest = useRef({ onChange, onRun });
  latest.current = { onChange, onRun };

  useEffect(() => {
    const colour = new Compartment();
    const v = new EditorView({
      parent: host.current!,
      state: EditorState.create({
        doc: value,
        extensions: [
          Prec.highest(keymap.of([{ key: "Mod-Enter", run: () => (latest.current.onRun(), true) }])),
          lineNumbers(), history(), drawSelection(), indentOnInput(), bracketMatching(), closeBrackets(), highlightActiveLine(),
          keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
          colour.of(syntax(lang) ?? []), indentUnit.of(pathInfo(lang).indent), EditorState.tabSize.of(4), syntaxHighlighting(classHighlighter), badLine, EditorView.lineWrapping,
          EditorView.contentAttributes.of({ "aria-label": label, autocapitalize: "off", autocorrect: "off", spellcheck: "false" }),
          EditorView.updateListener.of((u) => u.docChanged && latest.current.onChange(u.state.doc.toString())),
        ],
      }),
    });
    view.current = v;
    let live = true;
    if (!syntax(lang)) loadSyntax(lang).then((s) => live && v.dispatch({ effects: colour.reconfigure(s) }), () => {});
    return () => ((live = false), v.destroy());
    // The editor is rebuilt only for another language. Other changes go through the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, label]);
  useEffect(() => {
    const v = view.current!;
    if (v.state.doc.toString() !== value) v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: value } });
  }, [value]);
  useEffect(() => void view.current!.dispatch({ effects: setBad.of(bad) }), [bad]);

  const put = (s: string) => {
    const v = view.current!;
    const inside = { "${}": 2, 'f""': 2, '$""': 2, "<!-- -->": 5 }[s] ?? s.length;
    const { from, to } = v.state.selection.main;
    v.dispatch({ changes: { from, to, insert: s }, selection: { anchor: from + inside } });
    v.focus();
  };
  return (
    <div className="editor">
      <div className="editor-host" ref={host} />
      <div className="signs" role="group" aria-label="Signs">
        {pathInfo(lang).keys.map((k) => (
          <button key={k} type="button" onPointerDown={(e) => e.preventDefault()} onClick={() => put(k)} aria-label={k === "    " ? "4 spaces" : k}>
            {k === "    " ? "4 spaces" : k}
          </button>
        ))}
      </div>
    </div>
  );
}
