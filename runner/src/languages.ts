/** How to build and start one program in each language. Paths are inside the runner container. */
export type Language = {
  file: string;
  build?: string[];
  start: string[];
  /** Largest amount of memory the program may ask for, in KB. Left out where the language reserves far more than it uses. */
  memory?: number;
  env?: Record<string, string>;
};
const native = 512 * 1024;
const csc = ["/opt/dotnet/dotnet", "/opt/dotnet/csc/csc.dll"];

export const LANGUAGES: Record<string, Language> = {
  typescript: {
    file: "main.ts",
    build: ["/opt/ts/node_modules/.bin/tsc", "main.ts", "--ignoreConfig", "--strict", "--target", "es2024", "--module", "nodenext", "--moduleDetection", "force", "--typeRoots", "/opt/ts/node_modules/@types", "--types", "node", "--outDir", "out", "--inlineSourceMap", "--noEmitOnError", "--pretty", "false"],
    start: ["node", "--enable-source-maps", "--max-old-space-size=200", "out/main.js"],
  },
  node: { file: "main.mjs", start: ["node", "--max-old-space-size=200", "main.mjs"] },
  php: { file: "main.php", start: ["php", "-d", "display_errors=stderr", "-d", "html_errors=0", "-d", "log_errors=0", "-d", "memory_limit=128M", "main.php"], memory: native },
  java: {
    file: "Main.java",
    build: ["/opt/java/bin/javac", "-J-XX:TieredStopAtLevel=1", "-J-Xmx256m", "Main.java"],
    start: ["/opt/java/bin/java", "-XX:TieredStopAtLevel=1", "-XX:+UseSerialGC", "-Xmx200m", "Main"],
  },
  c: { file: "main.c", build: ["gcc", "-std=c17", "-Wall", "-O1", "-o", "main", "main.c", "-lm"], start: ["./main"], memory: native },
  cpp: { file: "main.cpp", build: ["g++", "-std=c++20", "-Wall", "-O1", "-o", "main", "main.cpp"], start: ["./main"], memory: native },
  csharp: {
    file: "main.cs",
    build: [...csc, "-nologo", "-noconfig", "-nostdlib", "-nullable:enable", "-langversion:latest", "-debug:embedded", "-out:main.dll", "@/opt/dotnet/refs.rsp", "/opt/dotnet/Usings.cs", "main.cs"],
    start: ["/opt/dotnet/dotnet", "exec", "--runtimeconfig", "/opt/dotnet/main.runtimeconfig.json", "main.dll"],
    env: { DOTNET_SYSTEM_GLOBALIZATION_INVARIANT: "1", DOTNET_GCHeapHardLimit: "0xC800000", DOTNET_TieredPGO: "0", DOTNET_gcServer: "0", DOTNET_EnableDiagnostics: "0" },
  },
  go: {
    file: "main.go",
    build: ["sh", "-c", "/opt/go/compile -p main -complete -importcfg /opt/go/importcfg -o main.o main.go && /opt/go/link -importcfg /opt/go/importcfg -s -w -o main main.o"],
    start: ["./main"],
    env: { GOMEMLIMIT: "200MiB" },
  },
  rust: { file: "main.rs", build: ["/opt/rust/bin/rustc", "--edition", "2024", "-C", "debuginfo=0", "-o", "main", "main.rs"], start: ["./main"], memory: native },
};
