// Generates a clean one-page placeholder CV (public/Lucky_CV.pdf).
// Replace the contents below with your real CV when ready — or swap the file.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "public");
mkdirSync(outDir, { recursive: true });
const out = join(outDir, "Lucky_CV.pdf");

const W = 612;
const H = 792;
const M = 56;
const INK = "0.06 0.01 0.11";
const BRAND = "0.06 0.72 0.5";

const content = [];
let y = 0;

function text(str, x, size, bold = false, color = INK) {
  const esc = String(str).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  content.push(`BT /F${bold ? 2 : 1} ${size} Tf ${color} rg ${x} ${y} Td (${esc}) Tj ET`);
}

function rule(x, yy, w, h, color = BRAND) {
  content.push(`${color} rg ${x} ${yy} ${w} ${h} re f`);
}

function section(title) {
  text(title.toUpperCase(), M, 12, true, INK);
  y -= 4;
  rule(M, y, 52, 2);
  y -= 18;
}

function line(t) {
  text(t, M, 10, false, INK);
  y -= 14;
}

y = H - 96;
text("LUCKY", M, 30, true, INK);
y -= 26;
text("Full-Stack Software Developer", M, 14, false, BRAND);
y -= 18;
text("Kigali, Rwanda   |   github.com/Hatpac11-11   |   hello@lucky.dev", M, 10);
y -= 12;
rule(M, y, W - M * 2, 3);
y -= 30;

section("Profile");
line("Software developer from Rwanda, passionate about solving real-world");
line("problems with full-stack web applications. Focused on inventory systems,");
line("educational software, business solutions and beautiful interfaces.");
y -= 8;

section("Skills");
line("Frontend:  HTML5, CSS3, JavaScript, TypeScript, React, Tailwind CSS, Bootstrap");
line("Backend:   Node.js, Express.js, PHP, Laravel");
line("Database:  MySQL");
line("Tools:     Git, GitHub, VS Code, npm, Composer");
y -= 8;

section("Featured Projects");
line("Mizero Stock        - Smart inventory management system for schools");
line("SafeTalk RW         - Anonymous support platform for young people");
line("EduPay Pro          - School payment management platform");
line("Verse Waves         - Music discovery platform");
line("Stock Scape Anywhere - Cloud-based inventory platform");
y -= 8;

section("Learning Journey");
line("HTML  ->  CSS  ->  JavaScript  ->  React  ->  Node.js  ->  Express");
line("->  MySQL  ->  PHP  ->  Laravel  ->  Building Full Stack Applications");

// ---- Assemble PDF ----
const objects = [];
objects[0] = "<< /Type /Catalog /Pages 1 0 R >>";
objects[1] = "<< /Type /Pages /Kids [2 0 R] /Count 1 >>";
objects[2] = `<< /Type /Page /Parent 1 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents 5 0 R >>`;
objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";
const stream = content.join("\n");
objects[5] = `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`;

let pdf = "%PDF-1.4\n";
const offsets = [0];
objects.forEach((obj, i) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
});
const xrefStart = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += "0000000000 65535 f \n";
for (let i = 1; i <= objects.length; i++) {
  pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

writeFileSync(out, pdf);
console.log(`CV written to ${out} (${Buffer.byteLength(pdf)} bytes)`);
