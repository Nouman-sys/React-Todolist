import React, { useState } from 'react'
import Create from './Components/Create'
import Read from './Components/Read'

const App = () => {

  const [todos, settodos] = useState([{
    title:'Create your task',
    id:1,
    isCompleted:false,
  }])
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      
      <div className="mx-auto max-w-2xl">
        
        {/* Header */}
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.25em] text-indigo-400">
            My Productivity
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Todo List
          </h1>

          <p className="mt-3 text-slate-400">
            Add your tasks and stay organized.
          </p>
        </div>

        <Create todos={todos} settodos={settodos} />
        <Read todos={todos} settodos={settodos} />

      </div>
    </div>
  )
}

export default App