import React from "react";
import Home from "./assets/Home";
import About from "./assets/About";
import Services from "./Services";
import Contact from "./Contact";
import { BrowserRouter, Route, Routes } from "react-router";
import Navbar from "./assets/Navbar";
import { Techstack } from "./Techstack";
import { Html } from "./assets/Html";
import Css from "./assets/Css";
import { Javascript } from "./assets/Javascript";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />

          <Route path="techstack" element={<Techstack />}>
            <Route index element={<Html />} />
            <Route path="html" element={<Html />} />
            <Route path="css" element={<Css />} />
            <Route path="javascript" element={<Javascript />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
