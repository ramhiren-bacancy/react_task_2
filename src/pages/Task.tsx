import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../store/store'
import { deleteTask, toggleTask } from '../store/taskSlice'

const Task = () => {
      const tasks = useSelector((state:RootState )=> state.todo.task)
      const dispatch = useDispatch()
      console.log("task",tasks)

  return (
    <div>
      {tasks.map((t)=>(
        <div className='flex gap-2 justify-center p-4'>
            {t.name}
            <p>{t.completed.toString()}</p>
            <button className='text-black bg-green-400 px-2' onClick={()=>dispatch(toggleTask(t.id))}> toggle</button>
            <button className='text-black bg-red-400 px-2' onClick={()=>dispatch(deleteTask(t.id))}> delete</button>
        </div>
      ))}
    </div>
  )
}

export default Task
