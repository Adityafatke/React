import React from "react";
import { useState } from "react";

export const FormData = () => {
//   const [Name, setName] = useState("");
//   const [Email, setEmail] = useState("");
//   const [Pass, setPass] = useState("");

//   console.log("Name : =>", Name);
//   console.log("Email : =>", Email);
//   console.log("Pass: =>", Pass);

// console.log(Name);


const [Data , setData] = useState({
    name : "",
    email : "",
    password : ""
})

const [newData , setNewData] = useState({});

const handleData =(e) =>{
    // const name = e.target.name;
    // const value = e.target.value;
    
    // if(name=="name")
    //     setName(value);
    // if(name=="email")
    //     setEmail(value);
    // if(name=="password")
    //     setPass(value);
    
    const {name, value} = e.target;
    setData({...Data,[name] : value});

    // console.log(Data)
}

const handleSubmit = (e) =>{
    e.preventDefault();
    setNewData({...Data})

}


  return (
    <div className="flex justify-center gap-10">
      <div className="border p-4 mt-5">
        <h1>From</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 ">
          <input
            type="text"
            placeholder="Enter a Name"
            name="name"
           
            className="border p-2"
            onChange={handleData}
          />
          <input
            type="text"
            placeholder="Enter a Email"
            name="email"
            className="border p-2"
           onChange={handleData}
          />
          <input
            type="text"
            
            placeholder="Enter a Password"
            name="password"
            className="border p-2"
            onChange={handleData}
          />
          <button className="border p-2 rounded-2xl bg-green-800 font-extrabold text-white">
            Submit
          </button>
        </form>
      </div>
      <div className=" p-4">
        <div className="border w-60 p-4">
          <h1>FormData</h1>
          <hr />
          <br />
          <h1>Name : {newData.name}</h1>
          <h1>Email :{newData.email} </h1>
          <h1>Password :    {newData.password}</h1>
        </div>
      </div>
    </div>
  );
};
