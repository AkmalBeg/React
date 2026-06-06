import { useState } from 'react'
import './App.css'

const App = () => {
  const [notes, setNotes] = useState('')
  const [title, setTitle] = useState('')
  const [allNotes, setAllNotes] = useState([])

  const formSubmitHandler = (e) => {
    e.preventDefault()
    if (!title && !notes) return
    setAllNotes([...allNotes, { title, notes }])
    setTitle('')
    setNotes('')
  }

  const deleteHandler = (index) => {
    const updated = [...allNotes]
    updated.splice(index, 1)
    setAllNotes(updated)
  }

  return (
    <div className='min-h-screen lg:flex bg-gray-100 w-full'>
      <form
        onSubmit={formSubmitHandler}
        className='flex lg:w-1/2 justify-between items-start p-10'
      >
        <div className='flex gap-2 w-1/2 items-start flex-col'>
          <input
            type="text"
            placeholder='Enter title'
            className='outline-none px-5 w-full py-2 border-2 rounded-md'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder='Enter description'
            className='outline-none px-5 w-full py-2 border-2 rounded-md'
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <button className='bg-blue-500 text-white px-4 py-2 rounded-md'>
            Add Note
          </button>
        </div>
      </form>

      <div className='p-10 lg:w-1/2'>
        <h1 className='text-2xl font-bold'>Your Notes</h1>
        {allNotes.length === 0 && (
          <p className='text-gray-400 mt-4'>No notes yet — add one!</p>
        )}
        <div className='flex flex-wrap gap-5 mt-5'>
          {allNotes.map((note, index) => (
            <div key={index} className='h-52 w-40 rounded-2xl bg-gray-300 p-3 flex flex-col'>
              <h2 className='text-lg font-bold '>{note.title}</h2>
              <p className='text-gray-600 text-sm  flex-1 overflow-hidden'>
                {note.notes}
              </p>
              <button
                className='bg-red-500 text-white px-2 py-1 rounded-md mt-2'
                onClick={() => deleteHandler(index)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App


