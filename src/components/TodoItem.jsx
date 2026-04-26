import React from "react";

const TodoItem = ({ todo, toggleComplete, editTodo, handleDelete }) => {
  return (
    <li className="flex justify-between items-center p-2 bg-gray-100 rounded-md">
      <div className="flex gap-2 items-center">
        <input
          type="checkbox"
          className="h-4 w-4"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
        />

        <span
          className={
            "text-xl" + (todo.completed ? " line-through text-gray-500" : "")
          }
        >
          {todo.title}
        </span>
      </div>

      <div className="flex gap-2">
        <button
          className="bg-blue-500 px-3 py-1 text-white rounded-sm"
          onClick={() => editTodo(todo.id)}
        >
          EDIT
        </button>

        <button
          className="bg-red-500 px-3 py-1 text-white rounded-sm"
          onClick={() => handleDelete(todo.id)}
        >
          DELETE
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
