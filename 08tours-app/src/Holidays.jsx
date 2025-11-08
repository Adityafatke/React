import React from "react";

function Holidays({url,description}) {
  return (
    <>
      <div className="flex flex-col border border-2 hover:bg-gray-600 hover:text-white hover:scale-105  items-center w-111 h-120 rounded-3xl mx-5 shadow-2xl ">
        <img className="h-70 w-110 rounded-2xl" src={url} />
        <div>
          <h1 className="px-6 py-2 font-bold">{description}  </h1>
        </div>
      </div>
    </>
  );
}

export default Holidays;
