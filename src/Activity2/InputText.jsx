import { useState } from "react";

export default function InputText(){ 

    const [text,setText] = useState('')
    const [visible , setVisible] = useState(true)

    return(

        <>

        <h1>Activity 2</h1>

        <textarea
        rows={4}
        maxLength={100}
        value={text}
        onChange={(e)=>{setText(e.target.value)}}
        placeholder="type text"
        ></textarea>

        <p>Max Count {text.length}/100</p>
        <br></br>

        <button onClick={()=>setVisible(!visible)}> {visible ? 'hide' :'show'}</button>
        <button onClick={()=>setText('')}>clear</button>

        <br></br>

        { visible &&<textarea
        maxLength={100}
        rows={4}
        value={text}
        ></textarea>}
       


        </>
        

        
    )
}