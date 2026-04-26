import { useRef, useState, useEffect } from "react";
import { v4 as uuid } from "uuid";

import TodoInput from "./components/TodoInput.jsx";
import TodoList from "./components/TodoList.jsx";
// import TodoItem from "./components/TodoItem.jsx";

// const todo = {
//   id: 1,
//   title: 'New Task',
//   completed: true,
// };

// const id = uuid();
// console.log(id);

// const todos = [
//   {
//     id: 1,
//     title: 'Task 1',
//     completed: false,
//   },
//   {
//     id: 2,
//     title: 'Task 2',
//     completed: true,
//   },
// ];

const App = () => {
  const inputRef = useRef();
  //   const [todos, setTodos] = useState([]);

  const [todos, setTodos] = useState(() => {
    const storedTodos = localStorage.getItem("todos");
    return storedTodos ? JSON.parse(storedTodos) : [];
  });

  const [editingId, setEditingId] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleSave = () => {
    // inputRef.current.value = '';
    const value = inputRef.current.value.trim();
    if (!value) return;

    if (editingId) {
      const newTodos = todos.map((t) =>
        t.id === editingId
          ? {
              ...t,
              title: inputRef.current.value,
            }
          : t,
      );
      setTodos(newTodos);
      setEditingId("");
      inputRef.current.value = "";
      return;
    }

    const todo = {
      id: uuid(),
      title: inputRef.current.value,
      completed: false,
    };

    setTodos([todo, ...todos]);
    inputRef.current.value = "";
    // todos.push(todo);
    // console.log(todos);
  };

  const handleDelete = (id) => {
    const newTodos = todos.filter((todo) => todo.id != id);
    setTodos(newTodos);
  };

  const editTodo = (id) => {
    const todo = todos.find((todo) => todo.id === id);
    inputRef.current.value = todo.title;
    setEditingId(id);
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo,
      ),
    );
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-300">
      <div className="w-125 bg-white px-3 py-5 rounded-lg shadow h-125">
        <h1 className="text-center text-3xl font-bold mb-10">TO DO List</h1>

        <TodoInput
          inputRef={inputRef}
          handleSave={handleSave}
          editingId={editingId}
        />

        <TodoList
          todos={todos}
          toggleComplete={toggleComplete}
          editTodo={editTodo}
          handleDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default App;
