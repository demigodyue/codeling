/** The same small program in every language: reads a name and says hi. */
export const greet: Record<string, string> = {
  typescript: `import { readFileSync } from "node:fs";\nconst name: string = readFileSync(0, "utf8").trim();\nconsole.log(\`Hi \${name}\`);`,
  node: `import { readFileSync } from "node:fs";\nconsole.log("Hi " + readFileSync(0, "utf8").trim());`,
  php: `<?php echo "Hi " . trim(fgets(STDIN)) . "\\n";`,
  java: `import java.util.Scanner;\npublic class Main {\n  record P(String n) {}\n  public static void main(String[] args) {\n    System.out.println("Hi " + new P(new Scanner(System.in).nextLine()).n());\n  }\n}`,
  c: `#include <stdio.h>\nint main(void) { char n[50]; scanf("%49s", n); printf("Hi %s\\n", n); return 0; }`,
  cpp: `#include <iostream>\n#include <string>\nint main() { std::string n; std::getline(std::cin, n); std::cout << "Hi " << n << "\\n"; }`,
  csharp: `string? name = Console.ReadLine();\nvar list = new List<int> { 1, 2 };\nConsole.WriteLine($"Hi {name}" + (list.Sum() == 3 ? "" : "?"));`,
  go: `package main\n\nimport (\n\t"bufio"\n\t"fmt"\n\t"os"\n)\n\nfunc main() {\n\ts := bufio.NewScanner(os.Stdin)\n\ts.Scan()\n\tfmt.Println("Hi", s.Text())\n}`,
  rust: `use std::io;\nfn main() {\n    let mut n = String::new();\n    io::stdin().read_line(&mut n).unwrap();\n    println!("Hi {}", n.trim());\n}`,
};
