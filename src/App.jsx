//Color changer
import './index.css'
import App from './App.jsx'

import { useState } from "react";

let color = ["red", "yellow", "purple", "black", "grey"];

export default function ColorChanger() {
  const [bgColor, setBgColor] = useState("blue");

  function handlerandomcolor() {
   let(curentindexmathrandom) * color.length;
    setBgColor(currentIndex);
  }

  return (
    <div>
      <div
        style={{
          backgroundColor: bgColor,
          height: 200,
        }}
      ></div>
      <button onClick={() => handlerandomcolor()}>Change color </button>
    </div>
  );
}





//ToggleText
import {useState} from "react";

export default function ToggleText() {
  const [showText, setShowText] = useState(false);

  return (
    <div>
      {showText && <h1>Hello World</h1>}

      <button onClick={() => setShowText((value) => !value)}>
        {showText ? "Hide" : "Show"}
      </button>
    </div>
  );
}

// Counter
import {useState} from "react";
export default function CounterApp() {
  const [counter, setCounter] = useState(counter);


  return(
    <div>
      
        </div>
  );
}
//Math.floor(Math.random()%arr ar.length


