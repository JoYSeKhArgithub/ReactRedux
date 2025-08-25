import { createAsyncThunk } from "@reduxjs/toolkit";

interface ApiTodo {
    id:number;
    title: string;
}
interface Todo {
    id:string;
    todo: string;
}

export const fetchTodo = createAsyncThunk<Todo[]>(
    'todos/fetchTodos',
    async() =>{
            const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');

            if(!response.ok){
                throw new Error('Network Response was not good')
            }

            const data:ApiTodo[] = await response.json();

            const formated = data.map((todo)=>({
                id: todo.id.toString(),
                todo: todo.title
            }))
            return formated;
    }
)