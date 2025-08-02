'use client'
import { useEffect, useState } from 'react'

export default function Home() {
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')

  useEffect(() => {
    fetchNotes()
  }, [])

  const fetchNotes = async () => {
    const res = await fetch('/api/notes')
    const data = await res.json()
    setNotes(data)
  }

  const addNote = async () => {
    if (!newNote.trim()) return
    await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ note: newNote })
    })
    setNewNote('')
    fetchNotes()
  }

  const deleteNote = async (index) => {
    await fetch('/api/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ index })
    })
    fetchNotes()
  }

  return (
    <div className="container">
      <h1>📝 Personal Notes</h1>
      <textarea
        value={newNote}
        onChange={(e) => setNewNote(e.target.value)}
        placeholder="Type your note..."
      />
      <button onClick={addNote}>Add Note</button>

      <h2>Your Notes</h2>
      <div className="note-list">
        {notes.length === 0 ? <p>No notes yet.</p> :
          notes.map((note, index) => (
            <div key={index} className="note">
              <span>{note}</span>
              <button onClick={() => deleteNote(index)}>❌</button>
            </div>
          ))
        }
      </div>
    </div>
  )
}
