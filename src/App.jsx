import { useState } from "react"

export default function App(){
  const [bill, setBill] = useState()
  return(
    <div className="app">
      <Bill bill={bill} handleBillChange={setBill}/>
      <SelectPercentage />
      <Output />
    </div>
    
  )
}

function TipCalculator(){}

function Bill({ bill, handleBillChange }){
  return(
    <form>
      <label>How much was the bill?</label>
      <input type="number" value={bill} onChange={(e) => handleBillChange(e.target.value)}/>
    </form>
  )
}

function SelectPercentage(){
  
}

function Output(){}

function Result(){}