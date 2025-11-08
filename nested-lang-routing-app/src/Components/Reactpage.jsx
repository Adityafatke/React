import { NavLink, Outlet } from "react-router-dom";
 const Reactpage = () => {
  return (
    <>
      <div className="  bg-blue-500 flex gap-7">
        <div className="flex text-center px-7   h-[91.5vh]">
       <ul className="text-2xl font-bold  text-white">
        <li className="py-5"><NavLink to="History">History</NavLink></li>
        <li className="py-5"><NavLink to="Hooks">Hooks</NavLink></li>
        <li className="py-5"><NavLink to="State">State</NavLink></li>
        <li className="py-5"><NavLink to="Props">Props</NavLink></li>
        <li className="py-5"><NavLink to="Component">Component</NavLink></li>
       </ul>
       </div>
       <div className="bg-blue-400 p-5  w-[90%]">

       <Outlet/>

       </div>

      </div>
    </>
  )
}
export default Reactpage;
