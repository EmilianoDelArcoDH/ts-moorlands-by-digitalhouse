import esbuild from 'esbuild';
import fs from 'node:fs/promises';

const source = process.argv[2] || '/Users/macbookair/Desktop/digitalhouse-web-React_TypeScript';
const outfile = '/private/tmp/pai-course-bundle.mjs';
await esbuild.build({
  stdin: {
    contents: `export { courseTeacherGuides } from '${source}/lib/course-teacher-guides.ts'`,
    resolveDir: source,
    sourcefile: 'export.ts',
    loader: 'ts',
  },
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile,
  alias: { '@': source },
  logLevel: 'silent',
});
const { courseTeacherGuides } = await import(outfile);
const ids = new Set([
  'kick-off-3', 'web-1', 'web-2',
  'senior-tracks-1', 'senior-tracks-2', 'senior-tracks-3',
  'senior-tracks-javascript-1', 'senior-tracks-javascript-2', 'senior-tracks-javascript-3',
  'digital-mindset', 'circuitos', 'monedhas', 'ofimatica', 'primer-trabajo', 'modelos', 'automatia',
]);
const selected = courseTeacherGuides.filter((course) => ids.has(course.id));
await fs.mkdir('data/cursos', { recursive: true });
for (const course of selected) {
  await fs.writeFile(`data/cursos/${course.id}.json`, `${JSON.stringify(course, null, 2)}\n`);
}
console.log(`${selected.length} guías y ${selected.reduce((sum, course) => sum + course.units.length, 0)} clases extraídas.`);
