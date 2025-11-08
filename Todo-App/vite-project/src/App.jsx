import React, { useState } from 'react'
import TodoList from './Component/Todo-List'
import TaskContext from './Component/TaskContext';


const App = () => {

  const [allTodos,setAllTodos]=useState(
      ["Wake Up ",
        "Go To Gym",
        "Ready For The Job",
        "Come In The Office",
        "Leave Office"]);

  return (
    <div >
    <TaskContext.Provider value={{allTodos,setAllTodos}}>
    <TodoList/>
    </TaskContext.Provider>
    </div>
  )
}

export default App