import  { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from '../store/taskSlice'
import Task from './Task'

const Home = () => {
  const [name,setName] = useState("")
  const dispatch = useDispatch()

  function handleClick(){
    const task = {
      id: new Date().toString(),
      name : name,
      completed : false
    }

    console.log(task)
    dispatch(addTask(task))
    setName("")
  }
  return (
    <div>
      <p>Hello World</p>
      <input type="text" value={name} onChange={(e)=>setName(e.target.value)} className='border'/>
      <button onClick={handleClick}>Add</button>
      <Task/>
    </div>
  )
}

export default Home
