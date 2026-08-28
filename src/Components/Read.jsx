import React from 'react'
import { toast } from 'react-toastify'

const Read = (props) => {
  let todos = props.todos
  let settodos = props.settodos

let deleteHandler = (id)=>{
let filtertodos = todos.filter((todo)=>todo.id!==id)
settodos(filtertodos)
toast.error("Task is deleted")
}

  let RanderingTodos = todos.map((todo)=>{
    return(
      <li 
        key={todo.id}
        className="group flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900 px-4 py-4 transition hover:border-slate-700 hover:bg-slate-800/80"
      >
        <div className="flex min-w-0 items-center gap-3">
          
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-sm font-bold text-indigo-400">
            ✓
          </div>

          <span className="truncate text-slate-200">
            {todo.title}
          </span>

        </div>

        <span 
          onClick={()=>deleteHandler(todo.id)}
          className="shrink-0 cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
        >
          Delete
        </span>
      </li>
    )
  })

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl shadow-black/20">
      
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Your Tasks
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Your current tasks
          </p>
        </div>

        <div className="rounded-full bg-indigo-500/10 px-3 py-1 text-sm font-semibold text-indigo-400">
          {todos.length}
        </div>
      </div>

      <ol className="space-y-3">
        {RanderingTodos}
      </ol>

    </div>
  )
}

export default Read