import React from "react";

 const Propspage = () => {
  return (
    <div className="text-white font-bold">
      <h1 className="font-bold text-2xl text-orange-600 underline">props</h1>
      <p>
        What are Props in React?Props (short for properties) are read-only
        inputs passed from a parent component to a child component in React.
        They allow you to pass data and even functions down the component tree.
        Think of props like arguments to a function—they make components
        reusable and dynamic.In React, props (short for properties) are a way to
        pass data from a parent component to a child component. They act like
        arguments in a function, allowing components to be dynamic and reusable.
        For example, if you create a Greeting component that accepts a name
        prop, you can reuse it for different people by just changing the prop
        value. This makes React components flexible and easy to maintain. Props
        are immutable, meaning that once a component receives props, it cannot
        change them internally. If you want to modify data, you have to manage
        it in the parent component’s state and pass the updated values down as
        props. This ensures a one-way data flow, which is one of React’s core
        principles and helps keep applications predictable.
      </p>
    </div>
  );
};
export default Propspage

