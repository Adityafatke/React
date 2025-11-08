import React from "react";
import { useRef } from "react";

export const Hooks = () => {
  const inputbox = useRef(null);
  let num1 = useRef(null);
  let num2 = useRef(null);
  const heading = useRef(null);

  function Addition() {
    let n1 = Number.parseFloat(num1.current.value);
    let n2 = Number.parseFloat(num2.current.value);
    const add = n1 + n2;
    heading.current.innerText = add;
  }

  function ChangeBg() {
    console.log(inputbox.current.value);
    document.body.style.backgroundColor = inputbox.current.value;
  }

  return (
    <>
      <div className="p-5 flex gap-5 outline-none">
        <input
          className="border outline-none h-10 rounded-2xl p-4"
          ref={inputbox}
          type="text"
          placeholder="Enter Color Here..!!"
        />
        <button
          onClick={ChangeBg}
          className="border px-6 h-10 outline-none rounded-2xl "
        >
          Change
        </button>

        <input
          type="number"
          className="border outline-none h-10 rounded-2xl p-4"
          ref={num1}
          placeholder="enter Number 1 Here..!!"
        />
        <input
          type="number"
          className="border h-10 outline-none rounded-2xl p-4"
          ref={num2}
          placeholder="enter Number  2 Here..!!"
        />
        <button
          className="border h-10  px-6 rounded-2xl outline-none  text-center"
          onClick={Addition}
        >
          Make Addition
        </button>
        <h1 className="font-bold text-3xl outline-none" ref={heading}>
          0.00
        </h1>
      </div>
    </>
  );
};
