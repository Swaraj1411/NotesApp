import { promises as fs } from 'fs'
const file = process.cwd() + '/notes.json'

export async function POST(req) {
  const { index } = await req.json()
  const raw = await fs.readFile(file, 'utf-8')
  const notes = JSON.parse(raw || '[]')
  notes.splice(index, 1)
  await fs.writeFile(file, JSON.stringify(notes, null, 2))
  return new Response(JSON.stringify({ success: true }), { status: 200 })
}
