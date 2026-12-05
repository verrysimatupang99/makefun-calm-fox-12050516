export interface EntryValidation {
  ok: boolean;
  characters: number;
  bytes: number;
  problems: string[];
}

export function validateEntry(text: string): EntryValidation {
  const problems: string[] = [];
  const characters = Array.from(text).length;
  const bytes = new TextEncoder().encode(text).length;

  if (characters < 1 || characters > 140) problems.push(`character count ${characters} is outside 1-140`);
  if (text.trim().length === 0) problems.push('entry is only whitespace');
  if (/[\r\n]/.test(text)) problems.push('entry is not a single line');
  if (bytes !== characters && characters <= 140) problems.push('entry contains non-ASCII text; ASCII keeps the tie-break small');

  return { ok: problems.length === 0, characters, bytes, problems };
}

export function assertValidEntry(text: string): void {
  const validation = validateEntry(text);
  if (!validation.ok) throw new Error(`invalid entry.txt: ${validation.problems.join('; ')}`);
}
