import type { Response } from "../store/generated/graphql";

export function downloadResponsesCsv(
  formTitle: string,
  questions: { id: string; text: string }[],
  responses: Response[]
): void {
  const esc = (s: string) => `"${String(s).replace(/"/g, '""')}"`;
  const header = ["Response ID", ...questions.map((q) => q.text)];
  const lines = [header.map(esc).join(",")];
  for (const r of responses) {
    const row: string[] = [r.id];
    for (const q of questions) {
      const a = r.answers.find((x) => x.questionId === q.id);
      const val =
        a?.textValue ??
        (a?.selectedOptions?.length ? a.selectedOptions.join("; ") : "");
      row.push(val);
    }
    lines.push(row.map(esc).join(","));
  }
  const blob = new Blob([lines.join("\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${formTitle.replace(/[^\w\s-]/g, "_")}-responses.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
