import { useState } from 'react'

const UseStateExample = () => {
    const [count, setCount] = useState(0)
  return (
    <div>
      Use State belongs to react's state management, In react state management it refers to how data 
      is handled within a component specially when that data can change over time.
      
      Use State is a react hook that allows functional components to have state.It lets you add state 
      variables to your components which can be used to store data that can change and re render the 
      components when updated.

      Syntax of use state
      const [state,setState] = useState(InitialState)

      state: The current vallue of the state variable.
      setState: A function that updates the state.
      initialState: The initial value of the state variable.which can be a string, number, boolean array  etc

    <p>Count : {count}</p>
   <button style={{backgroundColor:"red"}}
   onClick={()=>setCount(count + 1)}>Increment +</button>

   <button style={{backgroundColor:"red"}}
   onClick={()=>setCount(count - 1)}>Decrement -</button>
    </div>
  )
}

export default UseStateExample
