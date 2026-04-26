import React from "react";

const TodoInput = ({ inputRef, handleSave, editingId }) => {
  return (
    <div className="flex gap-2 items-center mb-5">
      <input
        type="text"
        ref={inputRef}
        placeholder="Enter your task"
        className="w-full border-2 border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
      />

      <button
        className={`px-3 py-2 text-white rounded-sm ${
          editingId ? "bg-blue-500" : "bg-green-500"
        }`}
        onClick={handleSave}
      >
        {editingId ? "SAVE" : "ADD"}
      </button>
    </div>
  );
};

export default TodoInput;