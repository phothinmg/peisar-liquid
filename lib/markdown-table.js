function toMarkdownTable(rows, align = {}) {
  if (!rows.length) return "";

  const headers = Object.keys(rows[0]);
  const widths = headers.map((h) =>
    Math.max(h.length, ...rows.map((r) => String(r[h] ?? "").length), 3),
  );

  const escapeCell = (val) =>
    String(val ?? "")
      .replace(/\|/g, "\\|")
      .replace(/\n/g, "<br>");

  const formatRow = (cells) =>
    "| " +
    cells
      .map((cell, i) => {
        const text = escapeCell(cell);
        return align[headers[i]] === "right"
          ? text.padStart(widths[i])
          : text.padEnd(widths[i]);
      })
      .join(" | ") +
    " |";

  const separator =
    "| " +
    headers
      .map((h, i) => {
        const w = widths[i];
        const a = align[h];
        if (a === "center") return ":" + "-".repeat(w - 2) + ":";
        if (a === "right") return "-".repeat(w - 1) + ":";
        return "-".repeat(w);
      })
      .join(" | ") +
    " |";

  return [
    formatRow(headers),
    separator,
    ...rows.map((r) => formatRow(headers.map((h) => r[h]))),
  ].join("\n");
}

// Example usage
// const data = [
//   { Package: 'vite', Version: '6.0.0', Downloads: 1200000 },
//   { Package: 'marked', Version: '15.0.0', Downloads: 850000 },
// ];

// console.log(toMarkdownTable(data, { Version: 'center', Downloads: 'right' }));
export { toMarkdownTable };
