import { useState } from "react"

export default function App(){
  const [bill, setBill] = useState(0)
  const [userTip, setUserTip] = useState(0);
  const [friendTip, setFriendTip] = useState(0);
  return(
    <div className="app">
      <Bill bill={bill} handleBillChange={(value) => setBill(Number(value))} />
      <SelectPercentage tip={userTip} onChangePercentage={setUserTip}>
        <label>How did you like the service?</label>
      </SelectPercentage>
      <SelectPercentage tip={friendTip} onChangePercentage={setFriendTip}>
        <label>How did your friend like the service?</label>
      </SelectPercentage>
      <Output bill={bill} userTip={userTip} friendTip={friendTip}/>
    </div>
  )
}



function Bill({ bill, handleBillChange }){
  return(
    <form>
      <label>How much was the bill?</label>
      <input type="number" value={bill} onChange={(e) => handleBillChange(e.target.value)}/>
    </form>
  )
}

function SelectPercentage({ tip, onChangePercentage, children}){
  return(
    <form>
      {children}
      <select value={tip} onChange={(e) => onChangePercentage(Number(e.target.value))}>
        <option value="0">Unsatisfied (0%)</option>
        <option value="5">It was OK (5%)</option>
        <option value="10">It was good (10%)</option>
        <option value="20">It was amazing (20%)</option>
      </select>
    </form>
  )
}


function Output({ bill, userTip, friendTip }){
  if (!bill) return null;
  const averageTip = (userTip + friendTip) / 2;
  const totalTip = (bill * averageTip) / 100;
  return(
    <h3>You Pay ${bill + totalTip} (${bill} + ${totalTip} tip)</h3>
  )
}