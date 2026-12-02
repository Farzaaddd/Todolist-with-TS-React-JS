import React from 'react'
import { Todo as TodoType } from './Todos.type'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashAlt } from '@fortawesome/free-regular-svg-icons';

type TodoProps = {
    todo: TodoType;
    deleteTodo: (id: string) => boolean;
    toggleComplete: (id: string) => void;
};


function Todo({todo, deleteTodo, toggleComplete}: TodoProps) {
  return (
      <div className="Todo">
        <p
          className={`${todo.completed ? 'completed' : ''}`} // or completed className
        >
           {todo.title}
        </p>
        <div><FontAwesomeIcon icon={faTrashAlt} onClick={() => deleteTodo(todo.id)} /></div>
      </div>
  )
}

export default Todo
