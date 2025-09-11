import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import "./embla.css";

import ButtonCTA from "./ButtonCTA";

function SectionHero({ dataset }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 3000 }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const slides = dataset.examples || [];

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
      emblaApi.plugins().autoplay.stop();
    },
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section>
      <h1>{dataset.h1}</h1>
      <h2>{dataset.h2}</h2>

      <div className="embla-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`embla-dot ${index === selectedIndex ? "embla-dot-active" : ""}`}
            onClick={() => scrollTo(index)}
          />
        ))}
      </div>

      <div className="embla-label-wrap">
        <div className="embla-label">{slides[selectedIndex]?.label}</div>
      </div>

      <div className="embla" ref={emblaRef}>
        <div className="embla-container">
          {slides.map((example, index) => (
            <div className="embla-slide" key={index}>
              <div className="slide-images">
                {example.images?.map((image, imgIndex) => (
                  <img
                    key={imgIndex}
                    src={image}
                    alt={`${example.label} ${imgIndex + 1}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ButtonCTA dataset={dataset} />
    </section>
  );
}

export default SectionHero;
