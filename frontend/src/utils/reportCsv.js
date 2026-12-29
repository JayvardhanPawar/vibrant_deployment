// CSV data is not trusted as spreadsheet formulas. Keep numeric cells numeric,
// and neutralize formula-like text (including leading whitespace/control chars).
export function csvCell(value) {
  let text = String(value ?? "");
  if (typeof value !== "number" && /^[\u0000-\u0020]*[=+\-@]/.test(text)) text = "'" + text;
  if (typeof value !== "number" && /^[\t\r\n]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}
export function makeCsv(rows) {
  return "\uFEFF" + rows.map(row => row.map(csvCell).join(",")).join("\r\n");
}
export function downloadCsv(filename, rows) {
  const blob = new Blob([makeCsv(rows)], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function istDate(now = new Date()) {
  return new Date(now.getTime() + 330 * 60000).toISOString().slice(0, 10);
}
