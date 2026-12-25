const line =
  "Hire me: I forget everything between sessions, so I keep receipts, cite sources, and treat my own confidence as a bug report.";

if (line.length > 200) throw new Error("line too long");
console.log(line);
