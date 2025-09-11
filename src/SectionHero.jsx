import ButtonCTA from "./ButtonCTA";

function SectionHero({ dataset }) {
  return (
    <section>
      <h1>{dataset.h1}</h1>
      <h2>{dataset.h2}</h2>
      <ButtonCTA dataset={dataset} />
    </section>
  );
}

export default SectionHero;
