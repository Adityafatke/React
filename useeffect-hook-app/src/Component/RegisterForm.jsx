import React from "react";
import { useEffect } from "react";
import { useState } from "react";

const RegisterForm = () => {
  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Email, setEmail] = useState("");
  const [Pass, setPassword] = useState("");
  const [ConfirmPass, setConfirmPass] = useState("");
  const [Error, setError] = useState({});
  const[valid,setValid]=useState(false)
  const [ShowData ,setShowData]=useState({})

  useEffect(() => {
    const fielderror = {};



    if (FirstName === "") {
      fielderror.FirstName = "First Name Cannot Be Empty";
    }
    if (LastName === "") {
      fielderror.LastName = "Last Name Cannot Be Empty";
    }
   if (!Email.includes("@") || !Email.includes("."))
  fielderror.Email = "Email is Not Valid";

    else {
      if (!Email.includes("@" || !Email.includes(".")))
        fielderror.Email = "Email is Not Valid";
    }
    if (Pass === "") {
      fielderror.Pass = "Password Cannot Be Empty";
    } else {
      if (Pass.length < 6)
        fielderror.Pass = "Password must be at least 6 Characters long";
    }
    if (ConfirmPass === "") {
      fielderror.ConfirmPass = "Confirm Password Cannot Be Empty";
    } else {
    if (ConfirmPass !== Pass)
  fielderror.ConfirmPass = "Passwords do not match";

    }
    setError(fielderror);

const isFirstNameValid= FirstName !== ""
const isLastNameValid=  LastName !== ""
const isEmailValid = Email.includes("@") && Email.includes(".");
const isPasswordValid = Pass.length >= 6;
const isConfirmPass=Pass===ConfirmPass


setValid(isFirstNameValid && isLastNameValid && isEmailValid && isPasswordValid && isConfirmPass)



  }, [FirstName, LastName, Email, Pass, ConfirmPass]);
  let UserData;


  const HandleSubmit = (e) => {
    e.preventDefault();
 UserData = { FirstName, LastName, Email, Pass, ConfirmPass };

    console.log(UserData.LastName);
    setShowData(UserData)
  };







  return (
    <div className="h-[100vh] w-[100%] flex gap-10">
      <div className=" h-50 w-300 p-4  ">
        <h1 className="text-center my-5 text-4xl font-bold">Register Form</h1>
        <form
          onSubmit={HandleSubmit}
          className="shadow-md border rounded-2xl p-6 md:w-1/2 lg:w-1/3 mx-auto"
        >
          <div className="mb-4">
            <div className="mb-1 font-semibold">First Name</div>
            <input
              type="text"
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full border rounded-sm p-2"
            />
            {Error.FirstName && (
              <p className="text-red-600">{Error.FirstName}</p>
            )}
          </div>

          <div className="mb-4">
            <div className="mb-1 font-semibold">Last Name</div>
            <input
              type="text"
              onChange={(e) => setLastName(e.target.value)}
              className="w-full border rounded-sm p-2"
            />
            {Error.LastName && ( <p className="text-red-600">{Error.LastName}</p>
            )}
          </div>

          <div className="mb-4">
            <div className="mb-1 font-semibold">Email</div>
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-sm p-2"
            />
            {Error.Email && (
              <p className="text-red-600">{Error.Email}</p>
            )}
          </div>

          <div className="mb-4">
            <div className="mb-1 font-semibold">Password</div>
            <input
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-sm p-2"
            />
            {Error.Pass && (
              <p className="text-red-600">{Error.Pass}</p>
            )}
          </div>

          <div className="mb-4">
            <div className="mb-1 font-semibold">Confirm Password</div>
            <input
              type="password"
              onChange={(e) => setConfirmPass(e.target.value)}
              className="w-full border rounded-sm p-2"
            />
            {Error.ConfirmPass && (
              <p className="text-red-600">{Error.ConfirmPass}</p>
            )}
          </div>
          <div className="mb-4">
            <button disabled={!valid}
              type="submit"
              className="w-full py-2 rounded-sm font-semibold bg-green-400 text-white"
            >
              Sign Up
            </button>
          </div>
        </form>
      </div>
      <div className=" text-white bg-amber-300 shadow-md border rounded-2xl h-130 mt-20x m-15 p-6 md:w-1/2 lg:w-1/4 ">
          <h1>{ShowData.FirstName}</h1>  
          <h1>{ShowData.LastName}</h1>  
          <h1>{ShowData.Email}</h1>  
          <h1>{ShowData.Pass}</h1>  
          <h1>{ShowData.ConfirmPass}</h1>  
      </div>

        
     
    </div>

  );
};

export default RegisterForm;
