import React from "react";

export const Statepage = () => {
  return (
    <div className="text-white font-bold">
      <h1 className="font-bold text-2xl text-orange-600 underline">State</h1>
      <p>
        What is State in React? In React, state refers to an object that stores
        dynamic data about a component. Unlike props, which are read-only and
        passed from parent to child, state is internal and controlled by the
        component itself. Whenever the state of a component changes, React
        automatically re-renders the UI to reflect those changes. This makes
        React applications interactive and dynamic.
      </p>
    </div>
  );
};
export default Statepage
