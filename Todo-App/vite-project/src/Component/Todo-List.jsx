import React, { useContext, useState } from 'react';
import ShowTodo from './ShowTodo';
import TaskContext from './TaskContext';

const TodoList = () => {
  const { allTodos, setAllTodos } = useContext(TaskContext); // ✅ get shared data
  const [userInput, setUserInput] = useState('');

  const handleClick = () => {
    if (userInput.trim() === '') return; // skip empty input
    setAllTodos([...allTodos, userInput]); // ✅ update global list
    setUserInput(''); // clear input
  };

  return (
    <div className="flex justify-center items-center h-[90vh] bg-gray-100">
      <div className="bg-gray-200  shadow-violet-400 text-white font-semibold w-90 flex flex-col justify-center items-center gap-3 text-2xl p-6 rounded-xl shadow-lg transition duration-200">
        <h1 className="text-3xl text-violet-500 font-bold mb-2">Todo List</h1>

        <div className="flex gap-3">
          <input
            type="text"
            onChange={(e) => setUserInput(e.target.value)}
            value={userInput}
            className="bg-white text-gray-800 w-60 rounded-md p-2 text-base outline-none focus:ring-2 focus:ring-violet-500"
            placeholder="Enter task here..."
          />

          <button
            onClick={handleClick}
            type="button"
            className="bg-violet-500 hover:bg-violet-600 text-white text-lg font-semibold px-6 py-2 rounded-md transition duration-200"
          >
            Add
          </button>
        </div>

        <ShowTodo />
      </div>
    </div>
  );
};

export default TodoList;
