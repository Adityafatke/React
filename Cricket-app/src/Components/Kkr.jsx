import React from 'react'

function Kkr() {
  let kkr = [
  {
    name: "Shreyas Iyer",
    image: "https://thepatriot.in/wp-content/uploads/2025/04/Shreyas-Iyer.jpg",
    role: "Batsman",
  },
  {
    name: "Phil Salt",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/1220.png",
    role: "Wicketkeeper",
  },
  {
    name: "Rinku Singh",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU0rqIUm7-F_13nGw5Imy79pKfmj3z5FbTng&s2",
    role: "Batsman",
  },
  {
    name: "Nitish Rana",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdCITFLAS0Dn9dluFdwMTwBCAwtZoh7JKw2Q&s",
    role: "Batsman",
  },
  {
    name: "Andre Russell",
    image: "https://static.toiimg.com/photo/119127559.cms",
    role: "All-rounder",
  },
  {
    name: "Venkatesh Iyer",
    image: "https://d1k8sn41pix00a.cloudfront.net/media/players/photos/venkatesh_iyer.jpeg",
    role: "All-rounder",
  },
  {
    name: "Sunil Narine",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/203.png",
    role: "All-rounder",
  },
  {
    name: "Mitchell Starc",
    image: "https://www.kkr.in/static-assets/images/players/10053.png?v=111.76",
    role: "Bowler",
  },
  {
    name: "Varun Chakravarthy",
    image: "https://iplcricbet.com/wp-content/uploads/2024/04/Varun-Chakravarthy.jpg",
    role: "Bowler",
  },
  {
    name: "Harshit Rana",
    image: "https://documents.iplt20.com/ipl/IPLHeadshot2025/1013.png",
    role: "Bowler",
  },
  {
    name: "Chetan Sakariya",
    image: "https://www.kkr.in/static-assets/images/players/68173.png?v=111.76",
    role: "Bowler",
  },
];

  return (
    <>
    <div className="flex gap-5 my-5 justify-center justify-around">
        <div className="h-130 w-[100%] inset-shadow-2xl flex justify-center"><img className="h-130 " src="https://www.kkr.in/static-assets/waf-images/36/0c/a7/4-3/8iiYBqHSXw.jpg" alt="" /></div>
     </div>
    <div className="flex gap-5 flex-wrap justify-center ">
        {kkr.map((user) => (
          <div className="h-75 w-70 flex rounded-2xl flex-col  item-center shadow-2xl   bg-blue-900">
            <img className=" h-50 w-75 rounded-2xl " src={user.image} alt="" />
            <h1 className="text-center text-blue-50 font-bold">{user.name}</h1>
            <h1 className="text-center text-blue-50 font-bold">{user.role}</h1>
          </div>
        ))}
      </div>
    
    </>
  )
}

export default Kkr