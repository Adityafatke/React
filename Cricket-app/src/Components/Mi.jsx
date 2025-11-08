import React from "react";

function Mi() {
  let obj = [
    {
      name: "Rohit Sharma",
      image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Prime_Minister_Of_Bharat_Shri_Narendra_Damodardas_Modi_with_Shri_Rohit_Gurunath_Sharma_%28Cropped%29.jpg",
      role: "Batsman",
    },
    {
      name: "Ryan Rickelton",
      image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/743.png",
      role: "Wicketkeeper",
    },
    {
      name: "Suryakumar Yadav",
      image: "https://www.hindustantimes.com/static-content/1y/cricket-logos/players/suryakumar-yadav.png",
      role: "Batsman",
    },
    {
      name: "Tilak Varma",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSojGEXdtk0EsCMmvQ5zx_Md0sti5l5h15Dsg&s",
      role: "All-rounder",
    },
    {
      name: "Hardik Pandya",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa3w4RVmiH-ytf2Z4Pz5YwbJRUMb-isF1INg&s",
      role: "All-rounder",
    },
    {
      name: "Naman Dhir",
      image: "https://ff1eb4aa.delivery.rocketcdn.me/wp-content/uploads/2024/03/Naman-Dhir.jpg",
      role: "All-rounder",
    },
    {
      name: "Mitchell Santner",
      image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/75.png",
      role: "All-rounder ",
    },
    {
      name: "Trent Boult",
      image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/66.png",
      role: "Bowler",
    },
    {
      name: "Jasprit Bumrah",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_87qlL4AYrEVGQmKXdiEJCI9pZJ3T5MBL3w&s",
      role: "Bowler",
    },
    {
      name: "Deepak Chahar",
      image: "https://i1.wp.com/crictoday.com/wp-content/uploads/2023/02/8089182.webp?ssl=1",
      role: "Bowler",
    },
    {
      name: "Vignesh Puthur",
      image: "https://static.toiimg.com/photo/120897188.cms",
      role: "Bowler",
    },
  ];

  return (
    <>
      <div className="flex gap-5 my-5 justify-center">
        <div className="h-130 w-[100%] flex justify-center inset-shadow-2xl"><img className="h-130" src="https://pitch-report.com/wp-content/uploads/2025/02/MI-Home-image-Pitch-Report.jpg" alt="" /></div>
        

    
      </div>
      <div className="flex gap-5 flex-wrap  justify-center ">
        {obj.map((user) => (
          <div className="h-75 w-70 flex rounded-2xl flex-col  item-center shadow-2xl  bg-blue-400">
            <img className=" h-50 w-75 rounded-2xl " src={user.image} alt="" />
            <h1 className="text-center text-blue-50 font-bold">{user.name}</h1>
            <h1 className="text-center text-blue-50 font-bold">{user.role}</h1>
          </div>
        ))}
      </div>
    </>
  );
}

export default Mi;
