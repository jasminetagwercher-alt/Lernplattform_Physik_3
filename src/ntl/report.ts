import { jsPDF } from "jspdf";
export async function report(lines: string[], filename: string) {
  const pdf = new jsPDF();
  const font = await fetch(new URL("./Labor.ttf", import.meta.url));
  if (!font.ok) throw Error();
  let bytes = "";
  for (const b of new Uint8Array(await font.arrayBuffer()))
    bytes += String.fromCharCode(b);
  pdf.addFileToVFS("Labor.ttf", btoa(bytes));
  pdf.addFont("Labor.ttf", "Labor", "normal");
  pdf.setFont("Labor");
  let y = 0;
  function page() {
    pdf
      .setFontSize(10)
      .setTextColor(25, 84, 86)
      .text("PHYSIK 3    /    LABORPROTOKOLL", 18, 17)
      .text(String(pdf.getNumberOfPages()), 188, 17);
    pdf.line(18, 21, 192, 21);
    y = 32;
  }
  page();
  lines.forEach((s, i) => {
    const h = s.startsWith("#");
    pdf.setTextColor(20, 35, 43).setFontSize(i === 0 ? 16 : h ? 12 : 10);
    for (const line of pdf.splitTextToSize(s.replace(/^#/, ""), 170)) {
      if (y > (h ? 256 : 276)) {
        pdf.addPage();
        page();
        pdf.setFontSize(h ? 12 : 10);
      }
      pdf.text(line, 18, y);
      y += h ? 8 : 6;
    }
    y += 2;
  });
  pdf.save(filename + ".pdf");
}
