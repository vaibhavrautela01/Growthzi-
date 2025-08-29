import React, { useState } from "react";
import "../styles/Hero.css"


function Hero() {



  const [open, setOpen] = useState(false);

 const [color, setColor] = useState();

 const [text, setText] = useState("Go");

const [size, setSize] = useState();

  return (


    
    <div className='hero'>


      
      <div className='heromain'>

      <div className='text1'>
        <div>
        <h1><span>HELLO IM 👋</span></h1>

        <h1><span>VAIBHAV RAUTELA</span></h1>

        <p>"Believe in yourself and success will follow your unstoppable determination."</p>


        <button className='btn' style={{ backgroundColor: color, fontSize: `${size}px` }} onClick={() => setOpen(!open)} >{text}</button>
        
        
        
        </div>

        <div className='vphoto'>
          <img src="/vaibhav.jpg" /></div>
        </div>


 {open && (

<div className="open">
  
          <button className="open2">



          <b>Choose Button Color:</b>

          <input type="radio" name="c" onChange={() => setColor("blue")}/> Blue

          <input type="radio" name="c" onChange={() => setColor("green")}/>Green
            
          <input type="radio" name="c" onChange={() => setColor("red")}/>Red



          </button>




          <button className="open2">
            
          <b>Name button:</b><input type="text" value={text} onChange={(e) => setText(e.target.value)}/>
          
          </button>





          <button className="open2">
            <b>Choose Size:</b>

           <input type="range" min="10" max="40" value={size} onChange={(e) => setSize(e.target.value)}/>{size}

          </button>





          <button className="submitt" onClick={() => setOpen(false)}>Save</button>



        </div>
      )}

        </div>
    </div>
  )
}

export default Hero
