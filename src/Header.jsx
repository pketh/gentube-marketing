import ButtonCTA from "./ButtonCTA";

function Header({ dataset, isLarge = false }) {
  return (
    <header>
      <p>GenTube</p>
      <div>
        <ButtonCTA dataset={dataset} />
        <a href="#">Log In</a>
      </div>
    </header>
  );
}

export default Header;
