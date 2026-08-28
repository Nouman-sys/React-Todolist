import { nanoid } from 'nanoid'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

const Create = (props) => {
  let todos = props.todos
  let settodos = props.settodos

const {
  register,
  handleSubmit,
  reset,
  formState: { errors },
}=useForm()

let submitHandle = (data)=>{
  data.isCompleted = false
  data.id = nanoid()

  let copytodos = [...todos]
  copytodos.push(data)
  settodos(copytodos)

  toast.success("Task is created")
  reset()

}

  return (
    <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl shadow-black/20">
      
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-white">
          Add Task
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          What do you need to get done?
        </p>
      </div>

      <form 
        onSubmit={handleSubmit(submitHandle)}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <div className="flex-1">
          <input
            {...register('title', {required:'Title can not be empty'})}
            type="text"
            placeholder="Enter Task"
            className={`w-full rounded-xl border bg-slate-950 px-4 py-3.5 text-white outline-none transition placeholder:text-slate-500 focus:ring-2 ${
              errors.title
                ? 'border-red-500/60 focus:ring-red-500/20'
                : 'border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20'
            }`}
          />

          {errors && errors.title && errors.title.message &&(
            <small className="mt-2 block text-sm text-red-400">
              {errors.title.message}
            </small>
          )}
        </div>

        <button
          className="rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500 active:scale-95"
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default Create