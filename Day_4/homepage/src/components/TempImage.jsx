import hero from "../assets/hero.png";

const Image = () => {
  return (
    <>
      <img
        src={hero}
        alt="Hero"
         className="w-full h-[500px] object-cover"
      />
    </>
  );
};

export default Image;