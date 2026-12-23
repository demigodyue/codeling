import type { CSSProperties, ReactNode } from "react";

const v = (vars: Record<string, number | string>) => vars as CSSProperties;

/**
 * A title whose letters slide in, last letter first, 15ms apart (Sizzle Atlas's SlantText).
 * `load` plays with the page. Otherwise it plays when the title scrolls into view.
 */
export function Chars({ text, load }: { text: string; load?: boolean }) {
  const total = text.replace(/\s/g, "").length;
  let k = 0;
  return (
    <>
      <span className="sr">{text}</span>
      <span aria-hidden="true" className={load ? "chars load-chars" : "chars"} data-reveal={load ? undefined : "slant"}>
        {text.split(" ").map((w, i) => (
          <span key={i}>{i > 0 && " "}<span className="char-word">{Array.from(w, (c, j) => <span key={j} className="char" style={v({ "--ci": total - 1 - k++ })}>{c}</span>)}</span></span>
        ))}
      </span>
    </>
  );
}

/** The giant wordmark: each letter rolls up while thinner slices trail behind it (Sizzle Atlas's LetterRoll). */
export function LetterRoll({ text }: { text: string }) {
  return Array.from(text, (ch, i) => (
    <span key={i} className="roll" style={v({ "--li": i })}>
      <span className="roll__el">{[0, 1, 2, 3, 4].map((ci) => <span key={ci} className="roll__copy" style={v({ "--ci": ci })}>{ch}</span>)}</span>
      <span className="roll__el roll__el--next"><span className="roll__copy">{ch}</span></span>
    </span>
  ));
}

/** Words that fill in as you scroll past them. */
export const ScrubWords = ({ text }: { text: string }) => <p data-scrub="words" className="scrub">{text.split(" ").map((w, i) => <span key={i}>{i > 0 && " "}<span className="word">{w}</span></span>)}</p>;

/** A button-shaped link that flips over in 3D when you point at it. */
export function Flip({ href, children, quiet, tone = "yellow", className = "", style }: { href: string; children: ReactNode; quiet?: boolean; tone?: "yellow" | "coral" | "sky" | "mint"; className?: string; style?: CSSProperties }) {
  return (
    <a href={href} className={`btn-flip ${quiet ? "btn-flip--quiet" : ""} ${className}`} data-accent={tone} style={style}>
      <span className="btn-flip__inner">
        <span aria-hidden="true" className="btn-flip__back"><span className="btn-flip__label">{children}</span></span>
        <span className="btn-flip__front"><span className="btn-flip__bg" /><span className="btn-flip__text">{children}</span></span>
      </span>
    </a>
  );
}
