import { Search as Glass } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { type Item, type Lang, loadCourse, PATHS, pathInfo } from "../content";

type Hit = { lang: Lang; item: Item };
/** Finds lessons in every language. The lessons are only loaded once someone starts to search. */
export function Search() {
  const [text, setText] = useState("");
  const [all, setAll] = useState<Hit[]>();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLFormElement>(null);
  const load = () => {
    setOpen(true);
    if (!all) Promise.all(PATHS.map((p) => loadCourse(p.id))).then((cs) => setAll(cs.flatMap((c) => c.items.map((item) => ({ lang: c.id, item })))), () => {});
  };
  useEffect(() => {
    const out = (e: Event) => !box.current?.contains(e.target as Node) && setOpen(false);
    const slash = (e: KeyboardEvent) => {
      if (e.key !== "/" || (e.target as Element).closest?.("input, textarea, [contenteditable]")) return;
      e.preventDefault();
      box.current?.querySelector("input")?.focus();
    };
    addEventListener("pointerdown", out);
    addEventListener("focusin", out);
    addEventListener("keydown", slash);
    return () => (removeEventListener("pointerdown", out), removeEventListener("focusin", out), removeEventListener("keydown", slash));
  }, []);
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const score = ({ lang, item }: Hit) => {
    const title = item.title.toLowerCase();
    const rest = `${title} ${pathInfo(lang).name.toLowerCase()} ${lang} ${item.idea.toLowerCase()}`;
    return words.every((w) => rest.includes(w)) ? 1 + words.filter((w) => title.includes(w)).length * 2 : 0;
  };
  const hits = words.length && all ? all.map((h) => ({ ...h, s: score(h) })).filter((h) => h.s).sort((a, b) => b.s - a.s).slice(0, 8) : [];
  const close = () => (setOpen(false), setText(""), (document.activeElement as HTMLElement)?.blur());
  return (
    <form ref={box} className="search" role="search" onSubmit={(e) => { e.preventDefault(); box.current?.querySelector<HTMLAnchorElement>(".found a")?.click(); }} onKeyDown={(e) => e.key === "Escape" && close()}>
      <Glass size={18} aria-hidden="true" />
      <input type="search" value={text} onChange={(e) => (setText(e.target.value), load())} onFocus={load} placeholder="Search" aria-label="Search lessons" autoComplete="off" />
      {open && words.length > 0 && (
        <div className="found">
          {hits.map(({ lang, item }, i) => (
            <a key={item.id} href={`#/learn/${lang}/${item.id}`} data-lang={lang} style={{ "--i": i } as React.CSSProperties} onClick={() => setTimeout(close)}>
              <b>{pathInfo(lang).name}</b><span><strong>{item.title}</strong><small>{item.idea}</small></span>
            </a>
          ))}
          {!hits.length && <p>{all ? "No lesson found. Try a shorter word, like loop or colour." : "Looking..."}</p>}
        </div>
      )}
    </form>
  );
}
