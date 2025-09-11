// import { useState } from "react";
import Header from "./Header";
import SectionHero from "./SectionHero";
import SectionRemix from "./SectionRemix";

const datasets = {
  default: {
    h1: "Bring Any Character, Scene or Story to Life in Seconds",
    h2: "Free, unlimiated, and instant",
    cta: "Start Creating",
    examples: [
      {
        label: "Create Original Characters",
        images: [
          "/placeholder.webp",
          "/placeholder.webp",
          "/placeholder.webp",
          "/placeholder.webp",
        ],
      },
      {
        label: "sample 2",
        images: [
          "/placeholder.webp",
          "/placeholder.webp",
          "/placeholder.webp",
          "/placeholder.webp",
        ],
      },
      {
        label: "sample 3",
        images: [
          "/placeholder.webp",
          "/placeholder.webp",
          "/placeholder.webp",
          "/placeholder.webp",
        ],
      },
      {
        label: "sample 4 placeholder",
        images: [
          "/placeholder.webp",
          "/placeholder.webp",
          "/placeholder.webp",
          "/placeholder.webp",
        ],
      },
    ],
  },
  // TODO art, oc, meme
  test: {
    h1: "testttt",
    // rest of the content here...
  },
};

function App() {
  const dataset = () => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("test")) {
      return datasets["test"];
    } else {
      return datasets["default"];
    }
  };

  return (
    <>
      <Header dataset={dataset()} />

      {/* TODO CREATE wild images at the speed of thought */}

      <SectionHero dataset={dataset()} />
      <SectionRemix dataset={dataset()} />
    </>
  );
}

export default App;
