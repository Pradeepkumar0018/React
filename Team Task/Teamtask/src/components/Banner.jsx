import { useNavigate } from "react-router-dom";

const Banner = () => {

  const navigate = useNavigate();

  return (
    <div
      className="h-[500px] bg-cover bg-center flex flex-col justify-center items-center text-white"
      style={{
        backgroundImage: "url('/Images/banner.jpg')",
      }}
    >
      <h1 className="text-5xl font-bold">
        Latest News Portal
      </h1>

      <p className="text-xl mt-4">
        Stay Updated with the Latest News Around the World
      </p>

      <button
        onClick={() => navigate("/news")}
        className="mt-8 bg-red-600 px-6 py-3 rounded-lg hover:bg-red-700"
      >
        Explore News
      </button>
    </div>
  );
};

export default Banner;