import { useState } from "react";
import "./App.css";
import Header from "./Header";

const datasets = {
  default: {
    h1: "Default",
  },
  test: {
    h1: "testttt",
  },
};

function App() {
  const [count, setCount] = useState(0);

  const dataset = () => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("test")) {
      return datasets["test"];
    } else {
      return datasets["default"];
    }
  };

  const handleCountClick = () => {
    setCount((count) => count + 1);
  };

  return (
    <>
      <Header dataset={dataset()} />

      <div>
        <a href="https://vite.dev" target="_blank">
          <img src="/vite.svg" className="logo" alt="Vite logo" />
        </a>
      </div>
      <div className="card">
        <button onClick={handleCountClick}>count is {count}</button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
