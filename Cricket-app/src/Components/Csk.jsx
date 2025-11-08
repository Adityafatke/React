import React from 'react'

function Csk() {
  let csk = [
  {
    name: "Ruturaj Gaikwad",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/102.png",
    role: "Batsman",
  },
  {
    name: "Devon Conway",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc_7JVtjS5xfzZz_sxMixNj898mdTRxWyWxQ&s",
    role: "Batsman",
  },
  {
    name: "Shivam Dube",
    image: "https://d1k8sn41pix00a.cloudfront.net/media/players/photos/Shivam_Dube.webp",
    role: "All-rounder",
  },
  {
    name: "MS Dhoni",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjxlaN5tgtERkCbO9rYE7zifBEOrPIYAMSFA&s",
    role: "Wicketkeeper",
  },
  {
    name: "Moeen Ali",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/206.png",
    role: "All-rounder",
  },
  {
    name: "Ravindra Jadeja",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/9.png",
    role: "All-rounder",
  },
  {
    name: "Sameer Rizvi",
    image: "https://iplcricbet.com/wp-content/uploads/2024/06/Sameer-Rizvi.jpg",
    role: "Batsman",
  },
  {
    name: "Deepak Chahar",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/140.png",
    role: "Bowler",
  },
  {
    name: "Matheesa Pathirana",
    image: "https://iplcricbet.com/wp-content/uploads/2024/02/Matheesha-Pathirana.jpg",
    role: "Bowler",
  },
  {
    name: "Tushar Deshpande",
    image: "https://d1k8sn41pix00a.cloudfront.net/media/players/photos/tushar_deshpande.jpeg",
    role: "Bowler",
  },
  {
    name: "Mustafizur Rahman",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQLoRN_4fDdKKZyvtdAGkeBZUb4VMZLqvaZA&s",
    role: "Bowler",
  },
];

  return (
    <>

     <div className="flex gap-5 my-5 justify-center justify-around">
        <div className="h-130 w-[100%] inset-shadow-2xl flex justify-center"><img className="h-130 " src="https://www.sportsvirals.com/wp-content/uploads/2025/06/CSK-Squad-2025.jpg" alt="" /></div>
     </div>
    <div className="flex gap-5 flex-wrap justify-center ">
        {csk.map((user) => (
          <div className="h-75 w-70 flex rounded-2xl flex-col  item-center shadow-2xl   bg-yellow-200">
            <img className=" h-50 w-75 rounded-2xl " src={user.image} alt="" />
            <h1 className="text-center text-blue-10 font-bold">{user.name}</h1>
            <h1 className="text-center text-blue-10 font-bold">{user.role}</h1>
          </div>
        ))}
      </div>
    
    </>
  )
}

export default Csk