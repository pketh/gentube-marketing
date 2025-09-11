import { useState } from "react";
import Header from "./Header";
import SectionHero from "./SectionHero";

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
      <SectionHero dataset={dataset()} />
    </>
  );
}

export default App;
