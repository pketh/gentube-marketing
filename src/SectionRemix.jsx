import { useCallback, useEffect, useState, useRef } from "react";

import ButtonCTA from "./ButtonCTA";

const remixDatasets = [
  {
    sourceImage: "/placeholder.webp",
    sourceAvatar: "/avatar.webp",
    resultVideo: "/resultVideo.webp",
    resultImage: null,
    resultAvatar: "/avatar.webp",
    name: "▶️ Make Video",
    isFavorited: true,
  },
];

function SectionRemix({ dataset }) {
  return (
    <section>
      <h2>Remix, Share, Explore Worlds and Characters Created by Others</h2>

      {/* todo loop over remixesDataset */}
      {/* TODO to component */}
      <div className="remix row center">
        <div className="remix-media remix-image">
          <img src="/placeholder.webp" />
          <img src="/avatar.webp" />
        </div>
        <div className="line-arrow-wrap">
          <img className="heart" src="/heart.svg" />
          <div className="line-arrow"></div>
          <div className="badge">
            <span>{remixDatasets[0].name}</span>
          </div>
        </div>
        <div className="remix-media remix-video">
          <img src="/placeholder.webp" />
          <video src="/video.mp4" />
          <img src="/avatar.webp" />
        </div>
      </div>
    </section>
  );
}

export default SectionRemix;
