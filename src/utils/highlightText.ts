export function highlightText(
  text: string,
  query: string
): (string | { match: string })[] {
  if (!query) return [text];

  const regex = new RegExp(`(${query})`, "gi");
  const parts = text.split(regex);

  return parts.map((part) =>
    part.toLowerCase() === query.toLowerCase()
      ? { match: part }
      : part
  );
}
