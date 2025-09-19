import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset, incrementByAmount } from './features/counterSlice';
import './Counter.css';

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(1);

  return (
    <div className="space-wrapper">
      <div className="space-card">
        <h1 className="space-title">🌌 Space Counter</h1>

        <div className="space-display">{count}</div>

        <div className="space-buttons">
          <button className="btn decrement" onClick={() => dispatch(decrement())}>➖ Decrement</button>
          <button className="btn increment" onClick={() => dispatch(increment())}>➕ Increment</button>
        </div>

        <div className="space-buttons">
          <button className="btn reset" onClick={() => dispatch(reset())}>🔄 Reset</button>
        </div>

        <div className="space-input">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="input-box"
          />
          <button className="btn add-amount" onClick={() => dispatch(incrementByAmount(amount))}>
            🚀 Add {amount}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
