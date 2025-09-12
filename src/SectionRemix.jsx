import { useCallback, useEffect, useState, useRef } from "react";

import ButtonCTA from "./ButtonCTA";

const remixDatasets = [
  {
    sourceImage: "https://d2z5znftraj9jv.cloudfront.net/jn7acfx7h3b8cvvv4m4ez6f21n7qf9zh.webp",
    sourceAvatar: "https://d2z5znftraj9jv.cloudfront.net/jn77zspz095wa59ts182zx359x7ma2z7.webp",
    resultVideo: "https://v3.fal.media/files/kangaroo/a0IDkpW3sO5B3wOKSAulE_output.mp4",
    resultImage: null,
    resultAvatar: "https://d2z5znftraj9jv.cloudfront.net/profile_1755268557349_m322i08w.webp",
    name: "▶ Make Video",
    isFavorited: true,
  },
];

// https://d2z5znftraj9jv.cloudfront.net/jn70jtd0p2wnnt05m5fsy2tchx7q9vaq.webp
// chaotic
// https://d2z5znftraj9jv.cloudfront.net/jn740xjckqde4xysxyksfevrc57qe59t.webp

function SectionRemix({ dataset }) {
  return (
    <section>
      <h2>Remix, Share, Explore Worlds and Characters Created by Others</h2>

      {/* todo loop over remixesDataset */}
      {/* TODO to component */}
      <div className="remix-wrap row center">
        <div className="remix">
          {/* source */}
          <div className="media-wrap">
            <img className="user-image" src={remixDatasets[0].sourceImage} />
            <img className="user-avatar" src={remixDatasets[0].sourceAvatar} />
          </div>
          {/* info */}
          <div className="line-arrow-wrap">
            {/* badge */}
            <div className="line-annotation">
              {remixDatasets[0].isFavorited && (
                <img className="heart" src="/heart.svg" />
              )}
              <div className="badge">
                <span>{remixDatasets[0].name}</span>
              </div>
            </div>
            {/* arrow */}
            <div className="line-arrow"></div>
          </div>
          {/* result */}
          <div className="media-wrap">
            {/* <img src="/placeholder.webp" />*/}
            {remixDatasets[0].resultVideo && (
              <video className="user-image" src={remixDatasets[0].resultVideo} playsinline="true" autoplay="true" loop="true" muted="true" />
            )}
            {remixDatasets[0].resultImage && (
              <img className="user-image" src={remixDatasets[0].resultImage} />
            )}
            <img className="user-avatar" src={remixDatasets[0].resultAvatar} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default SectionRemix;
