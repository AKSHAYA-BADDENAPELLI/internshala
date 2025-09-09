import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import styles from "../styles/Calculator.module.css";

export default function MortgageCalculator(){
  const router = useRouter();
  const { taxes: qTaxes, zip: qZip } = router.query || {};
  const [price, setPrice] = useState(300000);
  const [down, setDown] = useState(60000);
  const [rate, setRate] = useState(5.0);
  const [years, setYears] = useState(30);
  const [taxes, setTaxes] = useState( Number(qTaxes) || 0 );
  const [zip, setZip] = useState(qZip || '');
  const [monthly, setMonthly] = useState(0);
  const [principalInterest, setPrincipalInterest] = useState(0);

  useEffect(()=>{
    // if query params available on first load, set them
    if(qTaxes) setTaxes(Number(qTaxes));
    if(qZip) setZip(qZip);
  },[qTaxes,qZip]);

  useEffect(()=> calculate(), [price, down, rate, years, taxes]);

  function calculate(){
    const P = Math.max(0, price - down);
    const r = rate / 100 / 12;
    const n = years * 12;
    let M = 0;
    if(r === 0) M = P / n;
    else M = P * r / (1 - Math.pow(1 + r, -n));
    const monthlyTaxes = (Number(taxes) || 0) / 12;
    setPrincipalInterest(Number(M.toFixed(2)));
    setMonthly(Number((M + monthlyTaxes).toFixed(2)));
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.left}>
        <div className={styles.formCard}>
          <label>Home price
            <input type="number" value={price} onChange={e=>setPrice(Number(e.target.value))} />
          </label>

          <label>Down payment
            <input type="number" value={down} onChange={e=>setDown(Number(e.target.value))} />
          </label>

          <div className={styles.row}>
            <label>Interest rate (%)
              <input type="number" step="0.01" value={rate} onChange={e=>setRate(Number(e.target.value))} />
            </label>
            <label>Term (years)
              <input type="number" value={years} onChange={e=>setYears(Number(e.target.value))} />
            </label>
          </div>

  <label>Annual taxes
    <input type="number" value={taxes} onChange={e=>setTaxes(Number(e.target.value))} />
  </label>

  <label>ZIP
    <input type="text" value={zip} onChange={e=>setZip(e.target.value)} />
  </label>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.resultCard}>
          <h3>Estimated monthly payment</h3>
          <div className={styles.amount}>${monthly.toLocaleString()}</div>
          <div className={styles.breakdown}>
            <div><span>Principal & Interest</span><span>${principalInterest.toLocaleString()}</span></div>
            <div><span>Taxes (monthly)</span><span>${((Number(taxes)||0)/12).toFixed(2)}</span></div>
          </div>

          <div className={styles.smallPrint}>
            Calculations are estimates for demonstration only.
          </div>
        </div>
      </div>
    </div>
  )
}
