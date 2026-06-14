import { useState } from 'react'

const ConditionalRender = () => {
    const [isLogIn, setIsLogIn]=useState(false)
  return (
    <div>
      ConditionalRender has two types:
      1. Ternary operation (if-else)
         {isLogIn ? "Welcome user": "Nah get out"}
         <button onClick={()=>setIsLogIn(!isLogIn)}>
              {isLogIn ? "LogOut" : "LogIn"}
         </button>
    </div>
  )
}

export default ConditionalRender
