import { useState } from "react";
import "./styles/App.css";
import Hello from "./components/Hello";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <h1>Welcome to My React App 🚀</h1>

      <Hello />

      <p>Counter Value: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>
    </div>
  );
}

export default App;