function Counter2({ c2, customAddCount, setCustomVal }) {
  return (
    <div>
      <h2>Counter 2 Value: {c2}</h2>

      <input
        type="number"
        placeholder="Enter number"
        onChange={(e) => setCustomVal(Number(e.target.value))}
      />

      <button onClick={customAddCount}>Add Custom Value</button>
    </div>
  );
}

export default Counter2;
