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
           swal({
            title: "Are you sure?",
            text: "Once deleted, you will not be able to recover this task!",
            icon: "warning",
            buttons: ["Cancel", "Delete"],
        }).then(result => {
            if (result) {
            setTodos(todos.filter((todo) => todo.id !== id));
            swal("Task has been deleted!", {
                  title: "Successfully Deleted",   
                  icon: "success",     
            })
        }
        })

        return true
    }

    const toggleComplete = (id: string) => {
        setTodos(todos.map((todo) => 
            todo.id === id ? {...todo, completed: !todo.completed} : todo
        ))
        return true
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
