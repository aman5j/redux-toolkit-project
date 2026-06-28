import React from 'react'
import { useContext } from 'react'
import { storeContext } from './MainContext'
import "./CounterComponent.css";

export default function CounterComponent() {
    const { count, setCount } = useContext(storeContext)
    // console.log(count)

    return (
    <div className="counter-container">

      <div className="counter-card">

        <h1>Counter App</h1>

        <p>Click the button to increase the count</p>

        <div className="count-circle">
          {count}
        </div>

        <div className="button-group">

          <button
            className="decrease-btn"
            disabled={count === 0}
            style={{
                background: count === 0 ? "#5c595a" : "#ff2435",
                cursor: count === 0 ? "not-allowed" : "pointer",
            }}
            onClick={() => setCount(count - 1)}
          >
            − Decrease
          </button>


          <button
            className="increase-btn"
            onClick={() => setCount(count + 1)}
          >
            ＋ Increase
          </button>

        </div>

      </div>

    </div>
  );
}
