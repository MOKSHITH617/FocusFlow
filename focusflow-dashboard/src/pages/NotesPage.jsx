import { useEffect, useState } from "react"

import Sidebar from "../components/Sidebar"

const NotesPage = () => {

  // Current Logged In User
  const user =
    localStorage.getItem(
      "loggedInUser"
    )

  // Note Input
  const [noteInput, setNoteInput] =
    useState("")

  // User Specific Notes
  const [notes, setNotes] =
    useState(() => {

      const savedNotes =
        localStorage.getItem(
          `notes_${user}`
        )

      return savedNotes
        ? JSON.parse(savedNotes)
        : []
    })

  // Save Notes
  useEffect(() => {

    localStorage.setItem(
      `notes_${user}`,
      JSON.stringify(notes)
    )

  }, [notes, user])

  // Add Note
  const addNote = () => {

    if (noteInput === "") {

      alert("Write a note first")

      return
    }

    const newNote = {
      id: Date.now(),
      text: noteInput
    }

    setNotes([
      ...notes,
      newNote
    ])

    setNoteInput("")
  }

  // Delete Note
  const deleteNote = (id) => {

    const filteredNotes =
      notes.filter(note =>
        note.id !== id
      )

    setNotes(filteredNotes)
  }

  return (

    <div className="layout">

      <Sidebar />

      <div className="page-content">

        {/* PAGE HEADER */}

        <div className="page-header">

          <h1>
            Notes 📝
          </h1>

          <p>
            Save your ideas and thoughts
          </p>

        </div>

        {/* ADD NOTE */}

        <div className="notes-card">

          <div className="notes-input">

            <textarea
              placeholder="Write your note..."
              value={noteInput}
              onChange={(e) =>
                setNoteInput(
                  e.target.value
                )
              }
            />

            <button onClick={addNote}>
              Add Note
            </button>

          </div>

        </div>

        {/* NOTES LIST */}

        <div className="notes-list">

          {
            notes.length === 0 ? (

              <p>
                No notes added yet 📝
              </p>

            ) : (

              notes.map(note => (

                <div
                  key={note.id}
                  className="note-item"
                >

                  <p>
                    {note.text}
                  </p>

                  <button
                    onClick={() =>
                      deleteNote(note.id)
                    }
                  >
                    ❌
                  </button>

                </div>
              ))
            )
          }

        </div>

      </div>

    </div>
  )
}

export default NotesPage