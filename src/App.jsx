{/* Root component of the Application*/}
import { useState } from 'react'
{/*import reactLogo from './assets/react.svg'*/}
{/*import viteLogo from '/vite.svg'*/}
import './App.css'

function App() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [ans, setAns] = useState(0)

  function handleSum(){
    const sum = Number(num1) + Number(num2);
    setAns(sum);
  }

  

  return (
    <>
      <input 
        type="number"
        onChange={(e) => setNum1(e.target.value)}/> 
      <input
        type="number"
        onChange={(e) => setNum2(e.target.value)}/>

      <h1>Suma</h1>
      
        <button onClick={handleSum}>SUM</button>
        <h1>Sum result: {ans}</h1>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
     
    </>
  )
}

export default App
