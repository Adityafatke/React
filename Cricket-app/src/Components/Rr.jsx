import React from 'react'

function Rr() {
  let rr = [
  {
    name: "Sanju Samson",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/190.png",
    role: "Wicketkeeper",
  },
  {
    name: "Yashasvi Jaiswal",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/206.png",
    role: "Batsman",
  },
  {
    name: "Jos Buttler",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/182.png",
    role: "Batsman",
  },
  {
    name: "Shimron Hetmyer",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/210.png",
    role: "Batsman",
  },
  {
    name: "Riyan Parag",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpIjPZJ-uJoPdL1RT3J_xef94FPPmBKfk6Sg&s",
    role: "All-rounder",
  },
  {
    name: "Dhruv Jurel",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/1004.png",
    role: "Batsman",
  },
  {
    name: "Ravichandran Ashwin",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/8.png",
    role: "All-rounder",
  },
  {
    name: "Yuzvendra Chahal",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/75.png",
    role: "Bowler",
  },
  {
    name: "Trent Boult",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/66.png",
    role: "Bowler",
  },
  {
    name: "Avesh Khan",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/94.png",
    role: "Bowler",
  },
  {
    name: "Sandeep Sharma",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/62.png",
    role: "Bowler",
  },
];

  return (
    <>
    <div className="flex gap-5 my-5 justify-center justify-around">
        <div className="h-130 w-[100%] inset-shadow-2xl flex justify-center"><img className="h-130 " src="https://i.ytimg.com/vi/ZXCQ_DJCzw4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLC0HXJv2P_NsyGr8pI3uRwodzACFQ" alt="" /></div>
     </div>
    {
      <div className="flex gap-5 flex-wrap justify-center ">
        {rr.map((user) => (
          <div className="h-75 w-70 flex rounded-2xl flex-col  item-center shadow-2xl   bg-red-400">
            <img className=" h-50 w-75 rounded-2xl " src={user.image} alt="" />
            <h1 className="text-center text-blue-50 font-bold">{user.name}</h1>
            <h1 className="text-center text-blue-50 font-bold">{user.role}</h1>
          </div>
        ))}
      </div>
    }
    
    </>
  )
}

export default Rr