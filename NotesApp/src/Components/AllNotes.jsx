import React, { useState } from 'react'

const AllNotes = ({ notes, setNotes }) => {

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.noteId !== id));
  }

  const editNote = (id, title, description) => {
    setNotes(
      notes.map(note =>
        note.noteId === id
          ? { ...note, title, description }
          : note
      )
    )
  }

  return (
    <div className='flex flex-wrap gap-8 justify-center mt-8 p-8'>
      {notes.map((note) => (
        <Card
          key={note.noteId}
          note={note}
          deleteNote={deleteNote}
          editNote={editNote}
        />
      ))}
    </div>
  )
}

const Card = ({ note, deleteNote, editNote }) => {

  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(note?.title)
  const [description, setDescription] = useState(note?.description)

  const handleSave = () => {
    editNote(note.noteId, title, description)
    setIsEditing(false)
  }

  return (
    <div className='rounded overflow-hidden shadow-lg w-[400px] bg-transparent bg-opacity-50 border border-gray-300 p-8'>

      {isEditing ? (
        <div>
          <input
            type='text'
            value={title}
            className='border border-transparent rounded-sm bg-gray-200 w-full p-2 mb-2'
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            value={description}
            className='border border-transparent rounded-sm w-full bg-gray-200 p-2'
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      ) : (
        <div>
          <h2 className='font-bold text-lg mb-2'>Title : {note?.title}</h2>
          <p className='text-gray-700'>Description: {note?.description}</p>
        </div>
      )}

      <div className='flex'>
        {isEditing ? (
          <div className='flex gap-4 mx-auto mt-4'>
            <button
              onClick={handleSave}
              className='bg-[#e1d5e0] font-semibold py-2 px-4 rounded w-36'
            >
              Save
            </button>

            <button
              onClick={() => setIsEditing(false)}
              className='bg-[#e1d5e0] font-semibold py-2 px-4 rounded w-36'
            >
              Close
            </button>
          </div>
        ) : (
          <div className='flex mt-4 gap-4 justify-end'>
            <button
              onClick={() => setIsEditing(true)}
              className='text-white bg-green-500 rounded hover:bg-green-600 px-4 py-2.5'
            >
              Edit Note
            </button>

            <button
              onClick={() => deleteNote(note.noteId)}
              className='text-white bg-red-500 rounded hover:bg-red-600 px-4 py-2.5'
            >
              Delete Note
            </button>
          </div>
        )}
      </div>

    </div>
  )
}

export default AllNotes
