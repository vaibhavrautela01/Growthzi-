import React,{useState} from 'react'
import '../styles/About.css';

function About() {

  const [Edit, setEdit] = useState(false);

  const [text, setText] = useState("Believe in yourself, face challenges with courage, and success will follow your unstoppable determination.");

const handle1 = () => {

  if (Edit) {
    
    fetch("http://localhost:5000/update-section", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        component: "About",
        field: "aboutText",
        value: text,
      }),
    })

    
    setEdit(false);
  } 
  else 
  {
    setEdit(true);
  }
};

  return (

    <div className='about'>


      <h1 className='ahead'>ABOUT</h1>

      <div className='about1'>
          <div className='about2'>

         <h1><span>THOUGHT<h1 className='ab'>OF THE</h1></span></h1>
         <h1><span>DAY</span></h1></div>


         <div className='about4'>



          {Edit ? (

         <input type='text' className='about3' value={text} onChange={(e) => setText(e.target.value)}/>
         ) 
         : 
         (
        <div className='about3'>{text}</div>
        )}
          <br/>
         
      <button className='btn' id='btn' onClick={handle1}>{Edit ? "Save" : "Edit"}</button>
      </div>

      </div>




<div className="about7">
          <h1 className='ahead'>My Projects</h1>

  <div className='para'> <a href="https://github.com/vaibhavrautela01/carbooking" target="_blank">
  
  <img src="/project1.png" className="image" /></a>
  
  <div className='para2'>


    <h1>CAR POOLING:</h1>

    Making journeys possible in sharing from location A to location 
B. Seamlessly connect travellers for shared rides with the client used machine learning for dynamic pricing, rating 
customer and more. languages: Machine learning, flask, react, Node.js, SQL and so on.  
Additional features:  Added real-time tracking for the nearest people finding latitude and longitude. Tools used like 
React, Node.js, Machine Learning, Flask and so on. prototype model for parking of the lift-link network that give updates 
regards parking. For physical model- Arduino-Uno, sensor’s, dc Motor. 

</div>
</div>
  


 



    <div className='para'><a href="https://github.com/vaibhavrautela01/Real-Time-Based-Online-Test-App-Application" target="_blank" >

  <img src="/project2.png" className="image" />
  </a> 
<div className='para2'>  



  <h1>REAL TIME BASED ONLINE TESTAPP:</h1> 
  

  The university can choose 
from available plans for online tests and practice sets, and students can apply accordingly. Designed user interface using 
React. Developed and managed backend infrastructure with Express and Node.js. 
Additional:  Implemented secure authentication and authorization mechanisms to protect user data and restrict access. 
Integrated payment gateways and processed transactions, ensuring secure and reliable payment handling.   

</div>

</div>




   


    
  </div>
</div>




 
  )
}

export default About
