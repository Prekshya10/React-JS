import './App.css'
import JsxExample from './components/JsxExample'
import PropsExample from './components/PropsExample'
import GreetProps from './components/GreetProps'
import UseStateExample from './components/UseStateExample'
import ConditionalRender from './components/ConditionalRender'

function App() {
  return (
    <>
     <h1>
      Prekshya
      <JsxExample />
      <PropsExample title="Click me"/>
      <PropsExample title="Go to this link"/>
      <PropsExample title="Don't click"/>
      <GreetProps name="Prekshya"/>
      <UseStateExample />
      <ConditionalRender />
     </h1>
    </>
  )
}

export default App
