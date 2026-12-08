export function tokenize(command: string): TerminalToken[] {
  const parts = command.split(/(\s+)/).filter(part => part.length > 0);
  const firstWord = parts.findIndex(part => part.trim().length > 0);

  return parts.map((text, index) => ({
    text,
    kind: kindOf({ text, isFirst: index === firstWord }),
  }));
}

export const TOKEN_CLASSES: Record<TerminalTokenKind, string> = {
  command: "text-foreground",
  flag: "text-muted-foreground",
  string: "text-brand",
  arg: "text-foreground/80",
  space: "",
};

function kindOf({
  text,
  isFirst,
}: {
  text: string;
  isFirst: boolean;
}): TerminalTokenKind {
  if (text.trim().length === 0) return "space";
  if (isFirst) return "command";
  if (text.startsWith("-")) return "flag";
  if (text.startsWith('"') || text.startsWith("'")) return "string";
  return "arg";
}

export type TerminalTokenKind = "command" | "flag" | "string" | "arg" | "space";
export type TerminalToken = { text: string; kind: TerminalTokenKind };
