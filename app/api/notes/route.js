import { promises as fs } from 'fs';
const file = process.cwd() + '/notes.json';

export async function GET() {
  const data = await fs.readFile(file, 'utf8');
  return new Response(data, { status: 200 });
}

export async function POST(req) {
  const { note } = await req.json();
  const raw = await fs.readFile(file, 'utf8');
  const notes = JSON.parse(raw || '[]');
  notes.push(note);
  await fs.writeFile(file, JSON.stringify(notes, null, 2));
  return new Response(JSON.stringify({ success: true }), { status: 200 });
}
