import { useState } from "react";
import '../inputs/input.module.css'

export default function Inputs(){ 
  const [string , setString] = useState('')
  const [visible , setVisible] = useState(true)
  
    const write =(e)=>{setString(e.target.value)}
    

    return(
 <>
       

      
        <h1>Input here</h1>
         <input type={visible ? 'text' :'password'} value={string} onChange={write}></input>
         <button onClick={()=>{setVisible(!visible)}}>click</button>
     

       <p>{string}</p>

</>
    )
}