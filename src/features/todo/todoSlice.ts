import {createSlice} from '@reduxjs/toolkit';

import type { PayloadAction } from '@reduxjs/toolkit';
import { fetchTodo } from './todoThunk';


interface Todo {
    id: string,
    todo: string
}


export interface TodoState{
    allTodos: Todo[];
    loading: boolean,
    error: string|null
}

const initialState: TodoState ={
    allTodos: [],
    loading: false,
    error: null
}

const todoSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        addTodo: (state,action:PayloadAction<Todo>) =>{
            // state.allTodos = [...state.allTodos,action.payload]
            state.allTodos.push(action.payload)
            console.log(action)
        },
        deleteTodo: (state,action: PayloadAction<{id:string}>) =>{
            console.log(action)
            state.allTodos = state.allTodos.filter(
                (item)=> item.id !== action.payload.id
            )
        },
        editTodo: (state,action: PayloadAction<{id:string; todo:string}>)=>{
            console.log(action)
            state.allTodos = state.allTodos.map((item)=> item.id === action.payload.id? {...item,todo: action.payload.todo}:item)
        }
    },
    extraReducers: (builder)=>{
        builder
            .addCase(fetchTodo.pending, (state)=>{
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchTodo.fulfilled,(state,action)=>{
                console.log(action)
                state.allTodos.push(...action.payload)
                state.loading = false
            })
            .addCase(fetchTodo.rejected,(state,action)=>{
                state.loading = false;
                state.error = action.error.message || 'failed to fetch the todos ';
            })
    }

})

export const {addTodo,deleteTodo,editTodo} = todoSlice.actions;
export const todos = todoSlice.reducer;   