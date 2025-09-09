import { useState } from "react";
import { useRouter } from "next/router";
import Header from "../components/Header";

export default function MortgageCalculator() {
  const router = useRouter();
  const { taxes = 0, zip = "" } = router.query;

  const [principal, setPrincipal] = useState(200000);
  const [rate, setRate] = useState(5);
  const [years, setYears] = useState(30);
  const [monthly, setMonthly] = useState(null);

  const calculate = () => {
    const n = years * 12;
    const r = rate / 100 / 12;
    const monthlyPayment = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = monthlyPayment + Number(taxes) / 12;
    setMonthly(total.toFixed(2));
  };

  return (
    <>
      <Header />
      <div className="calculator">
        <h2>Mortgage Calculator</h2>
        <input
          type="number"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
          placeholder="Loan Amount"
        />
        <input
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          placeholder="Interest Rate (%)"
        />
        <input
          type="number"
          value={years}
          onChange={(e) => setYears(e.target.value)}
          placeholder="Years"
        />
        <button onClick={calculate}>Calculate</button>
        {monthly && <div className="result">Monthly Payment: ${monthly}</div>}
        <p style={{ marginTop: "1rem", color: "#555" }}>
          Zip Code: {zip || "Not provided"} | Taxes: ${taxes}
        </p>
      </div>
    </>
  );
}
