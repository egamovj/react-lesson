import Hero from "./Hero";
import Man from "./assets/image.png";

const Navbar = ({ name, surname, img }) => {
  const age = 25;

  return (
    <div className="">
      <h1>
        Hello my name is {name}, surname is {surname}
      </h1>
      <Hero />
      <h2>Age is: {age}</h2>
      <p>{age}</p>
      <img src={img} alt="" />
    </div>
  );
};

export default Navbar;
