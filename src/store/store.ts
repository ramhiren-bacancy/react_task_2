import { configureStore } from '@reduxjs/toolkit'
import taskSlice from './taskSlice'

export const store = configureStore({
    reducer:{
        todo:taskSlice
    }
})

export type RootState = ReturnType<typeof store.getState>