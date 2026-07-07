import Image from "./TempImage";

const Banner = () => {
  return (
    <>
      <Image />

      <div className="text-center mt-6">
        <h1 className="text-4xl font-bold text-blue-700">
          Welcome to Cricket World
        </h1>

        <p className="mt-3 text-gray-600">
          Explore Cricket Players, Matches and Tournaments
        </p>

        <button className="mt-5 bg-blue-700 text-white px-6 py-2 rounded-lg hover:bg-blue-900">
          Explore
        </button>
      </div>
    </>
  );
};

export default Banner;