import React, { useContext } from 'react';
import TaskContext from './TaskContext';

const ShowTodo = () => {
  const { allTodos, setAllTodos } = useContext(TaskContext); 

  const removeTask = (index) => {
    // keep every item except the one clicked
    const updatedTodos = allTodos.filter((_, i) => i !== index);
    setAllTodos(updatedTodos);
  };

  return (
    <div className='text-2xl text-gray-500'>
      {allTodos.map((todo, index) => (
        <h1 
          key={index}
          className='bg-white flex justify-between text-gray-800 w-80 rounded-md p-2 m-2 text-base outline-none focus:ring-2 focus:ring-violet-500'
        >
          {todo}
          <button 
            onClick={() => removeTask(index)} 
            className='bg-red-500 p-1 w-10 font-bold text-white rounded h-full'
          >
            X
          </button>
        </h1>
      ))}
    </div>
  );
};

export default ShowTodo;
