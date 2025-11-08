import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { data } from "react-router-dom";

export const Home = () => {
  const [userData, SetuserData] = useState([]);
  const [loading, SetLoading] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      SetLoading(true);

      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        const data = await response.json();
        SetuserData(data);
      } catch (error) {
        console.log("ERROR:", error.message);
      } finally {
        SetLoading(false);
      }
    };
    fetchUserData();
  });

  return (
    <div className="bg-gray-400 h-[90vh]">
      <h1 className="text-center font-bold text-3xl">Users Data</h1>
      {
        userData.map(user=><div>
          
          {user.name}</div>)
      }

    </div>
  );
};
