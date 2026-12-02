import React, { useState } from 'react'
import Todo from './Todo'
import TodoForm from './TodoForm'
import { Todo as TodoType } from './Todos.type'
import swal from 'sweetalert'

function TodosWrapper() {
    
    const [todos, setTodos] = useState<TodoType[]>([])

    const addTodo = (title: string): boolean => {
        setTodos([...todos, {id: crypto.randomUUID(), title, completed: false}])
      return true
    }

    const deleteTodo = (id: string) => {
        setTodos(todos.filter((todo) => todo.id !== id));

        return true
    }

    const toggleComplete = (id: string) => {
        // Codes
    }
  return (
     <div className="TodoWrapper">
      <h1>Todo List ❤️ </h1>
      {/* Add New Todo Form */}

      <TodoForm addTodo={addTodo}/>

    {
        todos.map((todo) => (
            <Todo 
                key={todo.id} 
                todo={todo} 
                deleteTodo={deleteTodo} 
                toggleComplete={toggleComplete} 
            />
        ))
    }
    </div>
  )
}

export default TodosWrapper
