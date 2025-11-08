import React from "react";

 const Historypage = () => {
  return (
    <div className="text-white font-bold">
      <h1 className="font-bold text-2xl text-orange-600 underline">History</h1>
      <p>
        React is a popular JavaScript library used for building user interfaces,
        primarily for single-page applications. It was developed by Facebook in
        2011 and open-sourced in 2013. The main goal of React was to solve the
        problem of efficiently updating the user interface when data changes.
        Before React, developers often struggled with keeping the UI in sync
        with the application state, leading to complex and error-prone code.
        React introduced the concept of a Virtual DOM, a lightweight
        representation of the real DOM. When the application state changes,
        React updates the Virtual DOM first, compares it with the previous
        version (a process called diffing), and then efficiently updates only
        the parts of the real DOM that changed. This made web applications
        faster and more responsive. Another important concept React introduced
        is component-based architecture, where the UI is broken down into
        reusable, self-contained components. This improves maintainability and
        code reusability. React has evolved significantly over the years. React
        16 (2017) introduced features like error boundaries and fragments. React
        16.8 (2019) introduced Hooks, which allow developers to use state and
        other React features in functional components without writing class
        components.
      </p>
    </div>
  );
};
export default Historypage

