import React, { useCallback, useState } from "react";

// Child component only re-renders when its props change
const ChildButton = React.memo(({ onClick }) => {
  console.log("Child rendered");

  return (
    <button onClick={onClick}>
      Child Button
    </button>
  );
});

function App() {
  const [count, setCount] = useState(0);

  // Function reference remains stable
  const handleChildClick = useCallback(() => {
    console.log("Child button clicked");
  }, []);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <ChildButton onClick={handleChildClick} />
    </div>
  );
}

export default App;