 import ProgressBar from './Components/ProgressBar'
import './App.css'
import { useState } from 'react'

function App() {

  const [progress,setProgress]= useState(0);

  function increase (){
setProgress((prevProg)=> Math.min(prevProg + 1,100));


  }
 

  return (
    <>
    <ProgressBar progress={progress} /> 
    <button onClick={increase} >Increase Progress</button>
    </>
  )
}

export default App
