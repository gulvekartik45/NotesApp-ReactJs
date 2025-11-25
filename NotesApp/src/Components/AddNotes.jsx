import React, { useState } from 'react'      

const AddNotes = ({ notes, setNotes }) => {

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

   const handleAddNote = () => {

        if(title ==='' || description === ''){
            alert("Please fill in both the title and description fields.");
            return;
        }
        const Note = {
            "noteId" : Date.now(),
            "title" : title,
            "description" : description
        }


        setNotes([...notes , Note]);

        setTitle("");
        setDescription("");

    }
  

  return (
    <div className="w-full flex justify-center mt-10 p-8">
      <div className="flex flex-col gap-4 w-full max-w-xl border rounded-2xl p-8 bg-white shadow-xl">

        <h1 className="text-3xl font-bold text-center mb-2">Add New Note</h1>

        <input 
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter the title..."
          className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter the description..."
          className="border p-3 rounded-xl h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
        ></textarea>

        <button 
          onClick={handleAddNote}
          className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition font-semibold text-lg">
          Save Note
        </button>

      </div>
    </div>
  )
}

export default AddNotes
