import { useState } from "react"

export default function App(){
  return(
    <Bill />
  )
}

function TipCalculator(){}

function Bill(){
  const [bill, setBill] = useState()
  return(
    <form>
      <label>How much was the bill?</label>
      <input type="number" value={bill} onChange={(e) => setBill(e.target.value)}/>
      <p>The Bill is {bill}</p>
    </form>
  )
}

function SelectPercentage(){}

function Output(){}

function Result(){}