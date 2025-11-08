import React from 'react'

function Rcb() {
  let rcb = [
  {
    name: "Faf du Plessis",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/24.png",
    role: "Batsman",
  },
  {
    name: "Virat Kohli",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/2.png",
    role: "Batsman",
  },
  {
    name: "Rajat Patidar",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/597.png",
    role: "Batsman",
  },
  {
    name: "Glenn Maxwell",
    image: "https://www.iplcricketmatch.com/wp-content/uploads/2024/03/Glenn-maxwell-IPL-Stats-Salary.jpg",
    role: "All-rounder",
  },
  {
    name: "Dinesh Karthik",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6nu0iPbMk4UeVRZYCGMILYAb0nW75F_iJCQ&s",
    role: "Wicketkeeper",
  },
  {
    name: "Cameron Green",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIt4Z_fQi5EoAEEGUdd5337We0Im4VMoNKtw&s",
    role: "All-rounder",
  },
  {
    name: "Mahipal Lomror",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrLNQDb0LRZWQ25JklkV1PVXADv-WpNj3Lfw&s",
    role: "All-rounder",
  },
  {
    name: "Karn Sharma",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1WH6hQ_12GJWDdQUuTcXD6lfSJCSMv1jRLA&s",
    role: "All-rounder",
  },
  {
    name: "Mohammed Siraj",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrKZ1N2Gg2zWLTvXEZUjp8uKS2blGedEMoZmFJoFfJ_Bi8SYTGUJFy-pO2J4g9n9VOFQY&usqp=CAU",
    role: "Bowler",
  },
  {
    name: "Alzarri Joseph",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/1944.png",
    role: "Bowler",
  },
  {
    name: "Reece Topley",
    image: "https://static-files.cricket-australia.pulselive.com/headshots/440/1208-camedia.png",
    role: "Bowler",
  },
];

  return (
    <>
       <div className="flex gap-5 my-5 justify-center justify-around">
        <div className="h-130 w-[100%] inset-shadow-2xl flex justify-center"><img className="h-130 " src="https://indiacsr.in/wp-content/uploads/2024/03/Royal-Challenger_Indiacsr-1024x743.jpg" alt="" /></div>
     </div>

    <div className="flex gap-5 flex-wrap justify-center ">
        {rcb.map((user) => (
          <div className="h-75 w-70 flex rounded-2xl flex-col  item-center shadow-2xl   bg-red-900">
            <img className=" h-50 w-75 rounded-2xl " src={user.image} alt="" />
            <h1 className="text-center text-blue-50 font-bold">{user.name}</h1>
            <h1 className="text-center text-blue-50 font-bold">{user.role}</h1>
          </div>
        ))}
      </div>
    
    </>
  )
}

export default Rcb