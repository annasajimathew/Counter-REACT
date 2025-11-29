import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount, reset } from "../redux/counterSlice";

function Counter() {
  const { count } = useSelector(state => state.counterReducer)
  const [amount, setAmount] = useState(0)

  const dispatch = useDispatch()

  const handleIncrement = () => {
    if (!amount || amount < 0) {
      alert("Invalid Amount")
    } else {
      dispatch(incrementByAmount(+amount))
    }
    setAmount("")
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark text-light">
      <div className="text-center " style={{ width: "600px" }}>
        <h2 className="mb-4">Counter App</h2>

        <div className="border border-light p-5 rounded">
          <h1 className=" display-1 text-danger fw-bold">{count}</h1>

          <div className="d-flex justify-content-center my-3 gap-3">
            <button onClick={() => dispatch(increment())} className="btn btn-success">Increment</button>
            <button onClick={() => dispatch(reset())} className="btn btn-danger">Reset</button>
            <button onClick={() => dispatch(decrement())} className="btn btn-warning">Decrement</button>
          </div>

          <div className="d-flex justify-content-center gap-2 mt-3">
            <input 
              onChange={e => setAmount(e.target.value)} 
              value={amount}
              type="number" 
              className="form-control w-50" 
              placeholder=" Enter Increment Amount" 
            />
            <button onClick={handleIncrement} className="btn btn-primary">Increment By Amount</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Counter;
