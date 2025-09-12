import { useCallback, useEffect, useState, useRef } from "react";

import ButtonCTA from "./ButtonCTA";

const remixDatasets = [
  {
    sourceImage:
      "https://d2z5znftraj9jv.cloudfront.net/jn7acfx7h3b8cvvv4m4ez6f21n7qf9zh.webp",
    sourceAvatar:
      "https://d2z5znftraj9jv.cloudfront.net/jn77zspz095wa59ts182zx359x7ma2z7.webp",
    resultVideo:
      "https://v3.fal.media/files/kangaroo/a0IDkpW3sO5B3wOKSAulE_output.mp4",
    resultImage: null,
    resultAvatar:
      "https://d2z5znftraj9jv.cloudfront.net/profile_1755268557349_m322i08w.webp",
    name: "▶ Make Video",
  },
  {
    sourceImage:
      "https://d2z5znftraj9jv.cloudfront.net/jn75vm1kre6tev9s53wyrgbga17qdcr5.webp",
    sourceAvatar:
      "https://d2z5znftraj9jv.cloudfront.net/jn7380asgzj8azz1zwvayy7jsh7j6ke7.webp",
    resultImage:
      "https://d2z5znftraj9jv.cloudfront.net/jn7ffb6ep823r44jwkzx38ws357qfdzj.webp",
    resultAvatar:
      "https://d2z5znftraj9jv.cloudfront.net/profile_1754247814605_6avtj8q1.webp",
    name: "Ukiyo-e Japanese Woodblock",
  },
  {
    sourceImage:
      "https://d2z5znftraj9jv.cloudfront.net/jn71062n4bqa93x4k2qzxjgf797d9ge7.webp",
    sourceAvatar:
      "https://d2z5znftraj9jv.cloudfront.net/legacy/profile_picture_3837e1c1-f22b-431e-92f1-a096a5870a27.webp",
    resultVideo:
      "https://v3.fal.media/files/elephant/onz-dcw8Lw9nOQA71wa-Q_output.mp4",
    resultImage: null,
    resultAvatar:
      "https://d2z5znftraj9jv.cloudfront.net/profile_1755268557349_m322i08w.webp",
    name: "▶ Make Comic Video",
  },
  {
    sourceImage:
      "https://d2z5znftraj9jv.cloudfront.net/jn7740rng565jant3g3zgq6e697qdcy8.webp",
    sourceAvatar:
      "https://d2z5znftraj9jv.cloudfront.net/jn77zspz095wa59ts182zx359x7ma2z7.webp",
    resultImage:
      "https://d2z5znftraj9jv.cloudfront.net/jn7cygbs4nme08nx19e1cgf2px7qfn5y.webp",
    resultAvatar:
      "https://d2z5znftraj9jv.cloudfront.net/profile_1757598506789_9kc5olpo.webp",
    name: "Ukiyo-e Japanese Woodblock",
  },
];

// https://d2z5znftraj9jv.cloudfront.net/jn70jtd0p2wnnt05m5fsy2tchx7q9vaq.webp
// chaotic
// https://d2z5znftraj9jv.cloudfront.net/jn740xjckqde4xysxyksfevrc57qe59t.webp

function SectionRemix({ dataset }) {
  return (
    <section>
      <h2>Remix, Share, Explore Worlds and Characters Created by Others</h2>

      <div className="remix-wrap row center">
        {remixDatasets.map((remixItem, index) => (
          <div key={index} className="remix">
            {/* source */}
            <div className="media-wrap">
              <img className="user-image" src={remixItem.sourceImage} />
              <img className="user-avatar" src={remixItem.sourceAvatar} />
            </div>
            {/* info */}
            <div className="line-arrow-wrap">
              {/* badge */}
              <div className="line-annotation">
                {/* <img className="heart" src="/heart.svg" />*/}
                <div className="">
                  <span>{remixItem.name}</span>
                </div>
              </div>
              {/* arrow */}
              <div className="line-arrow"></div>
            </div>
            {/* result */}
            <div className="media-wrap">
              {remixItem.resultVideo && (
                <video
                  className="user-image"
                  src={remixItem.resultVideo}
                  playsInline
                  autoPlay
                  loop
                  muted
                />
              )}
              {remixItem.resultImage && (
                <img className="user-image" src={remixItem.resultImage} />
              )}
              <img className="user-avatar" src={remixItem.resultAvatar} />
            </div>
          </div>
        ))}
      </div>

      {/* <div className=" row center">
        {remixDatasets.map((remixItem, index) => (
          <div key={index} className="remix">
            <img className="user-image" src={remixItem.sourceImage} />
            {remixItem.resultVideo && (
              <video
                className="user-image"
                src={remixItem.resultVideo}
                playsInline
                autoPlay
                loop
                muted
              />
            )}

            {remixItem.resultImage && (
              <img className="user-image" src={remixItem.resultImage} />
            )}
          </div>
        ))}
      </div>*/}
    </section>
  );
}

export default SectionRemix;
