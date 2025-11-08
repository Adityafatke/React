import React from "react";
import Comp1 from "./Component/Comp1";
import Comp2 from "./Component/Comp2";
import Comp3 from "./Component/Comp3";
import Comp4 from "./Component/Comp4";
import DemoContext from "./Context/Context";
import { useState } from "react";
import Counter from "./ComponentProj/CounterApp";
import CounterContext from "./ComponentProj/CounterContext";
import { use } from "react";

const App = () => {
  //prop driling means passimng one orops to the nested component
  // const[name,setName]=useState("aditya");

  const [count, setcount] = useState(11);

  return (
    <CounterContext.Provider value={{count,setcount}}>
      
      <div>
        <Counter />
      </div>
    </CounterContext.Provider>

    // <DemoContext.Provider value={{name,setName}}>
    // <div className='h-[100vh] flex flex-col gap-5'>
    //   App
    //   <Comp1/>

    //   </div>
    //   </DemoContext.Provider>
  );
};

export default App;
