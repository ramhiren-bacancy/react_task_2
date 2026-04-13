import { createSlice } from "@reduxjs/toolkit";

type Task = {
    id:string
    name : string
    completed : boolean
}

type InitType = {
    task : Task[]
}

const initialState:InitType = {
    task : []
}

export const taskSlice = createSlice({
    name:"task",
    initialState,
    reducers:{
        addTask(state,action){
            console.log("add Task")
            state.task.push(action.payload)
        },
        deleteTask(state,action){
            state.task = state.task.filter(i => i.id != action.payload)
        },
        toggleTask(state,action){
            const task = state.task.find(i=>i.id == action.payload)
            if (task){
                task.completed = !task.completed
            }

        }

    }
})


export const { addTask, deleteTask, toggleTask } = taskSlice.actions

export default taskSlice.reducer