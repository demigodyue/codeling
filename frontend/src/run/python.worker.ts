/// <reference lib="webworker" />
const HARNESS = `
import sys, io, json, traceback, builtins, os, tempfile
class _TooLong(Exception): pass
class _Out(io.TextIOBase):
    def __init__(self): self.buf = []; self.n = 0
    def writable(self): return True
    def write(self, s):
        self.n += len(s)
        if self.n > 60000: raise _TooLong("The code printed for too long")
        self.buf.append(s); return len(s)
    def text(self): return "".join(self.buf)
def _codeling(src, plain, stdin, tests):
    out = _Out(); answers = stdin.split("\\n") if stdin else []
    def ask(q=""):
        out.write(str(q))
        if not answers: raise EOFError("no answer left")
        a = answers.pop(0); out.write(a + "\\n"); return a
    ns = {"__name__": "__main__"}
    old = sys.stdout, sys.stderr, builtins.input
    os.chdir(tempfile.mkdtemp())
    fail = None; passed = []
    sys.stdout = sys.stderr = out; builtins.input = ask
    try:
        try:
            exec(compile(src, "main.py", "exec"), ns)
        except SystemExit: pass
        except BaseException as e:
            line = getattr(e, "lineno", None) if isinstance(e, SyntaxError) else None
            if line is None:
                for f in traceback.extract_tb(e.__traceback__):
                    if f.filename == "main.py": line = f.lineno
            msg = e.msg if isinstance(e, SyntaxError) else str(e)
            fail = {"raw": type(e).__name__.lstrip("_") + ": " + str(msg), "line": line}
        text = out.text()
        ns["_out"] = text; ns["_src"] = plain
        for t in tests:
            try: passed.append(fail is None and bool(eval(t, ns)))
            except BaseException: passed.append(False)
    finally:
        sys.stdout, sys.stderr, builtins.input = old
    return json.dumps({"out": text, "fail": fail, "passed": passed})
`;
type Py = { runPython(s: string): unknown; globals: { get(k: string): (...a: unknown[]) => string }; toPy(v: unknown): unknown };
let py: Promise<Py> | undefined;

onmessage = async ({ data }: MessageEvent) => {
  try {
    py ??= import(/* @vite-ignore */ data.base + "pyodide.mjs").then(async (m) => {
      const p: Py = await m.loadPyodide({ indexURL: data.base });
      p.runPython(HARNESS);
      return p;
    });
    const p = await py;
    postMessage({ ready: true });
    if (data.code === undefined) return;
    postMessage({ id: data.id, result: JSON.parse(p.globals.get("_codeling")(data.code, data.src, data.stdin ?? "", p.toPy(data.tests))) });
  } catch (e) {
    py = undefined;
    postMessage({ id: data.id, broken: String(e) });
  }
};
