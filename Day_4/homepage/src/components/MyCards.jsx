import card1 from "../assets/crds1.png";
import card2 from "../assets/crds2.png";
import card3 from "../assets/crds3.png";

export const Cards = () => {
  return (
    <>
      <div className="flex justify-center gap-8 mt-10">

        <div className="w-64 shadow-lg p-4 rounded">
          <img src={card1} alt="Bat" className="w-full h-40 object-cover" />
          <h2 className="text-xl font-bold mt-2">Cricket Bat</h2>
        </div>

        <div className="w-64 shadow-lg p-4 rounded">
          <img src={card2} alt="Ball" className="w-full h-40 object-cover" />
          <h2 className="text-xl font-bold mt-2">Cricket Ball</h2>
        </div>

        <div className="w-64 shadow-lg p-4 rounded">
          <img src={card3} alt="Team" className="w-full h-40 object-cover" />
          <h2 className="text-xl font-bold mt-2">Cricket Team</h2>
        </div>

      </div>
    </>
  );
};