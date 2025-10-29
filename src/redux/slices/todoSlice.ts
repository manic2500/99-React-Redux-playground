import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface ITodo {
    id: number
    name: string,
    completed: boolean
}

interface ITodos {
    todos: ITodo[]
}

// Initial State
const initialState: ITodos = {
    todos: [{ name: "x", completed: false, id: 1 }]
}

// Reducer
const todoReducer = {
    addTodo: (state: ITodos, action: PayloadAction<ITodo>) => {
        const newTodo = action.payload
        state.todos = [...state.todos, newTodo]
    },
    removeTodo: (state: ITodos, action: PayloadAction<number>) => {
        const id = action.payload
        state.todos = state.todos.filter((todo) => todo.id !== id);
    },
    toggleComplete: (state: ITodos, action: PayloadAction<number>) => {
        const id = action.payload
        state.todos = state.todos.map((todo) => {
            if (todo.id === id) {
                todo.completed = !todo.completed;
            }
            return todo;
        });
    },
    updateTodo: (state: ITodos, action: PayloadAction<ITodo>) => {
        const id = action.payload.id
        state.todos = [...state.todos.filter(t => t.id != id), action.payload]
    }
}


const todoSlice = createSlice({
    name: 'todo',
    initialState: initialState,
    reducers: todoReducer
})

export default todoSlice.reducer

export const { addTodo, removeTodo, toggleComplete, updateTodo } = todoSlice.actions