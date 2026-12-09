import { formatKey } from "./runtime.js";

import type { Member, TypeDefinition, TypeRef } from "./types.js";

export const renderType = (type: TypeRef): string => {
  switch (type.kind) {
    case "primitive":
      return type.name;
    case "reference":
      return type.name;
    case "array":
      return "Array<" + renderType(type.of) + ">";
    case "promise":
      return "Promise<" + renderType(type.of) + ">";
    case "function": {
      const args = Array.from(
        { length: type.args },
        (_, index) => "arg" + String(index) + ": unknown"
      );
      return "(" + args.join(", ") + ") => " + renderType(type.returns);
    }
    case "union": {
      const parts = Array.from(new Set(type.types.map(renderType)));
      return parts.length === 1 ? (parts[0] ?? "unknown") : parts.join(" | ");
    }
    default:
      return "unknown";
  }
};

export const renderMember = (member: Member): string => {
  if (member.kind === "method") {
    const args = Array.from(
      { length: member.args },
      (_, index) => "arg" + String(index) + ": unknown"
    );
    return (
      "  " +
      formatKey(member.name) +
      "(" +
      args.join(", ") +
      "): " +
      renderType(member.returns) +
      ";"
    );
  }

  const readonly = member.readonly ? "readonly " : "";
  const optional = member.optional ? "?" : "";
  return "  " + readonly + formatKey(member.name) + optional + ": " + renderType(member.type) + ";";
};

export function renderDefinitions(
  definitions: TypeDefinition[],
  rootName: string,
  version: string
): string {
  const ordered = [...definitions].sort((left, right) => {
    if (left.name === rootName) return -1;
    if (right.name === rootName) return 1;
    if (left.service !== right.service) return left.service ? -1 : 1;
    return left.name.localeCompare(right.name);
  });

  const lines: string[] = [
    "// Auto-generated from Platform's service registry. Do not edit.",
    "// Spotify version: " + version,
    ""
  ];

  for (const definition of ordered) {
    if (definition.alias) {
      lines.push("export type " + definition.name + " = " + renderType(definition.alias) + ";", "");
      continue;
    }

    if (definition.members.length === 0) {
      lines.push("export type " + definition.name + " = object;", "");
      continue;
    }

    lines.push("export interface " + definition.name + " {");
    for (const member of definition.members) lines.push(renderMember(member));
    lines.push("}", "");
  }

  return lines.join("\n").trimEnd() + "\n";
}
