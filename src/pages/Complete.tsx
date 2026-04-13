import React from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '../store/store'

const Complete = () => {
      const tasks = useSelector((state:RootState )=> state.todo.task)

      const completed = tasks.filter((t) => t.completed)

  return (
    <>
      {
        completed.map((t)=>{
            <p>{t.name}</p>
        })
      }
    </>
  )
}

export default Complete
