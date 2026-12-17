import { useState } from "react"

const EventDemo = () => {
const [text , settext] = useState("click Me");
  return (
    <div>
       <button onClick={()=>{settext("clicked")}}> {text}  </button>
      
    </div>
  )
}

export default EventDemo
