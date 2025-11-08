import React from 'react'
import { Navbar } from './assets/Components/Navbar'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import { Profile } from './assets/Components/Profile'


 const App = () => {
  // data.js
 const adi = 
  {
    name: "Aditya Fatke",
    role: "Software Developer",
    company: "TCS",
    experience: "2 Years",
    salary: "6 LPA",
    about: "React and .NET",
  };

  let abhi={
    name: "Abhijit Ruikar",
    role: "Backend Developer",
    company: "Infosys",
    experience: "3 Years",
    salary: "7 LPA",
    about: "Java and Spring Boot",
  };

  let pratham={
    name: "Prathamesh Bhosale",
    role: "Frontend Developer",
    company: "Wipro",
    experience: "1 Year",
    salary: "4.5 LPA",
    about: "React and Tailwind",
  }
  let vishal={
    name: "Vishal Sable",
    role: "Data Engineer",
    company: "Cognizant",
    experience: "4 Years",
    salary: "8 LPA",
    about: "cloud pipelines",
  };
  let vaibhav={
    name: "Vaibhav Rokade",
    role: "Mobile App Developer",
    company: "Capgemini",
    experience: "2 Years",
    salary: "5.5 LPA",
    about: "Flutter",
  };


  return (
    <>
    <BrowserRouter>
        <Navbar/>

        <Routes>

          <Route path='/Aditya' element={<Profile {...adi}/>} />
          <Route path='/Prathamesh' element={<Profile {...pratham}/>} />
          <Route path='/Vishal' element={<Profile {...vishal} />} />
          <Route path='/Abhijit' element={<Profile {...abhi}/>} />
          <Route path='/Vaibhav' element={<Profile {...vaibhav}/>} />
        </Routes>

    </BrowserRouter>
    </>
  )
}
export default App
