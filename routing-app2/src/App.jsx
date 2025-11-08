import React from "react";
import Navbar from "./Components/Navbar";
import { Technology } from "./Components/Technology";
import { PageNotFound } from "./Components/PageNotFound";
import { BrowserRouter, Route, Routes } from "react-router";

export default function App() {
  let obj = {
    tech: "Javascript",
    desc: "Scripting Language for Making Dynamic WebSites",
    bg: "bg-red-200",

  };
  let html = {
    name: "HTML",
    desc: "Hypertext Markup Language",
    bg: "bg-gray-400",

  };
  let css = {
    name: "CSS",
    desc: "Cascading Style Sheets",
    bg: "bg-red-400",
  };
  let react = {
    name: "react",
    desc: "React It is an Library Of Javascript",
    bg: "bg-gray-400",
  };
  let Angular = {
    name: "Angular",
    desc: "Angular It is an Framework Of Javascript",
    bg: "bg-red-400",
  };
  let talwind = {
    name: "talwind",
    desc: "Cascading Style Sheets framework for styling",
    bg: "bg-gray-400",
  };

  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route
            path="/javascript"
            element={<Technology name={obj.tech} desc={obj.desc} bg={obj.bg} />}
          />
          <Route
            path="/Html"
            element={<Technology name={html.name} desc={html.desc} bg={html.bg}/>}
          />
          <Route
            path="/Css"
            element={<Technology name={css.name} desc={css.desc} bg={css.bg} />}
          />
          <Route
            path="/react"
            element={<Technology name={react.name} desc={react.desc} bg={react.bg} />}
          />
          <Route
            path="/angular"
            element={<Technology name={Angular.name} desc={Angular.desc} bg={Angular.bg}/>}
          />
          <Route
            path="/tailwind"
            element={<Technology name={talwind.name} desc={talwind.desc}bg={talwind.bg} />}
          />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
