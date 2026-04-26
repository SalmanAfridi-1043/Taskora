import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ todos, toggleComplete, editTodo, handleDelete }) => {
  return (
    <ol className="flex gap-2 flex-col overflow-y-scroll h-80 pr-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          editTodo={editTodo}
          handleDelete={handleDelete}
        />
      ))}
    </ol>
  );
};

export default TodoList;
