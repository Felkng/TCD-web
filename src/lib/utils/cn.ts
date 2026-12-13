export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[];

function flattenClasses(inputs: ClassValue[], output: string[]): void {
  for (const input of inputs) {
    if (!input) continue;

    if (Array.isArray(input)) {
      flattenClasses(input, output);
      continue;
    }

    if (typeof input === "string" || typeof input === "number") {
      const trimmed = String(input).trim();
      if (trimmed) {
        output.push(trimmed);
      }
    }
  }
}

export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];
  flattenClasses(inputs, classes);
  return classes.join(" ");
}
