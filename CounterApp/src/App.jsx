import { useState } from "react";
import Counter1 from "./component/Counter1";
import Counter2 from "./component/Counter2";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [customVal, setCustomVal] = useState(0);

  const incrementCount = () => {
    setCount(count + 1);
  };

  const decrementCount = () => {
    setCount(count - 1);
  };

  const resetCount = () => {
    setCount(0);
  };

  const customAddCount = () => {
    setCount(count + customVal);
  };

  return (
    <>
      <h1>Count : {count}</h1>

      <button className=" " onClick={incrementCount}>Increment</button>
      <button onClick={decrementCount}>Decrement</button>
      <button onClick={resetCount}>Reset</button>
      <button onClick={customAddCount}>Custom Add</button>

      <Counter1 c1={count} />

      <Counter2
        c2={count}
        customAddCount={customAddCount}
        setCustomVal={setCustomVal}
      />
    </>
  );
}

export default App;
