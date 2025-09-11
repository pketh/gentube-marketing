import { useCallback, useEffect, useState, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import "./embla.css";

import ButtonCTA from "./ButtonCTA";

function SectionHero({ dataset }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 3000 }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const dotsRef = useRef(null);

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

  const triangleStyle = () => {
    const offset = 0;
    if (!dotsRef.current || slides.length < 2) {
      return { transform: `translateX(-${offset}px)` };
    }
    // calculate distance between dots
    const dots = dotsRef.current.children;
    const firstDot = dots[0];
    const secondDot = dots[1];
    if (!firstDot || !secondDot) {
      return { transform: `translateX(-${offset}px)` };
    }
    const firstDotCenter = firstDot.offsetLeft + firstDot.offsetWidth / 2;
    const secondDotCenter = secondDot.offsetLeft + secondDot.offsetWidth / 2;
    const dotSpacing = secondDotCenter - firstDotCenter;

    return {
      transform: `translateX(${(selectedIndex - (slides.length - 1) / 2) * dotSpacing - offset}px)`,
    };
  };

  return (
    <section>
      <h1>{dataset.h1}</h1>
      <h2>{dataset.h2}</h2>

      <div className="embla-dots" ref={dotsRef}>
        {slides.map((_, index) => (
          <button
            key={index}
            className={`embla-dot ${index === selectedIndex ? "embla-dot-active" : ""}`}
            onClick={() => scrollTo(index)}
          />
        ))}
      </div>
      <div className="row center">
        <div className="embla-label-triangle" style={triangleStyle()}></div>
      </div>
      <div className="badge">
        <span>{slides[selectedIndex]?.label}</span>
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
      <div className="row center">
        <ButtonCTA dataset={dataset} isLarge={true} />
      </div>
    </section>
  );
}

export default SectionHero;
