import { useState } from "react";
import "./index.css"

const tipOptions = [
  { value: 0, label: "Unsatisfied (0%)" },
  { value: 5, label: "It was OK (5%)" },
  { value: 10, label: "It was Good (10%)" },
  { value: 20, label: "It was Amazing (20%)" },
];

export default function App() {
  const [bill, setBill] = useState("");
  const [userTip, setUserTip] = useState(0);
  const [friendTip, setFriendTip] = useState(0);

  const averageTip = (userTip + friendTip) / 2;
  const totalTip = (bill * averageTip) / 100;

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Tip Calculator</h1>

        <Bill bill={bill} handleBillChange={(value) => setBill(Number(value))} />

        <SelectPercentage
          label="How did you like the service?"
          tip={userTip}
          onChangePercentage={setUserTip}
        />

        <SelectPercentage
          label="How did your friend like the service?"
          tip={friendTip}
          onChangePercentage={setFriendTip}
        />

        <Output bill={bill} totalTip={totalTip} />
      </div>
    </div>
  );
}

function Bill({ bill, handleBillChange }) {
  return (
    <div className="input-group">
      <label>How much was the bill?</label>
      <input
        type="number"
        min="0"
        placeholder="Enter bill amount"
        value={bill}
        onChange={(e) => handleBillChange(e.target.value)}
      />
    </div>
  );
}

function SelectPercentage({ label, tip, onChangePercentage }) {
  return (
    <div className="input-group">
      <label>{label}</label>
      <select
        value={tip}
        onChange={(e) => onChangePercentage(Number(e.target.value))}
      >
        {tipOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function Output({ bill, totalTip }) {
  if (!bill) return <p className="placeholder">Enter the bill to see the total.</p>;
  return (
    <div className="result">
      <h3>You Pay: ${(bill + totalTip).toFixed(2)}</h3>
      <p>(${bill} + ${totalTip.toFixed(2)} tip)</p>
    </div>
  );
}
