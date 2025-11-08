import React from "react";
import "../style/Hero.css";

import imgpic from "../assets/Adi-portfolio.jpg";

function Hero() {
  return (
    <>
      <div id="body-main-div">
        <div id="info-div">
          <h1 id="heading">
            Hello, I'm <br />
            Aditya Fatke
          </h1>
          <p id="my-info">
            Full Stack .NET Developer with strong knowledge of C, C#, <br /> SQL
            Server, and modern web technologies. Experienced in <br /> building
            scalable web applications, integrating back-end APIs, <br /> and
            designing clean database structures. Passionate about writing
            <br /> efficient, maintainable code and continuously learning new{" "}
            <br />
            technologies. Skilled in both front-end and back-end development,
            <br /> with a focus on delivering complete solutions that balance
            performance,{" "}
          </p>
          <button id="say-hello-btn">Say Hello!</button>

          <div id="btn-div">
            <div className="div-btn">
              <h1>1 Y.</h1> <br /> <p className="lastparagraph">Experience</p>{" "}
            </div>
            <div className="div-btn">
              <h1>10+</h1> <br /> <p className="lastparagraph">Projects</p>
            </div>
            <div className="div-btn">
              
              <h1>8+</h1> <br /> <p className="lastparagraph">Happy Client</p>
            </div>
          </div>
        </div>
        <div id="img-div">

          <img  src={imgpic} alt="" />
        </div>
      </div>
    </>
  );
}

export default Hero;
