import { useState } from "react";

const NewsCard = ({ news }) => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
      <img
        src={news.image}
        alt={news.title}
        className="w-full h-64 object-contain bg-gray-100"
      />

      <div className="p-5">
        <p className="text-gray-500 text-sm">{news.date}</p>

        <h2 className="text-2xl font-bold mt-2 mb-3">
          {news.title}
        </h2>

        <p className="text-gray-700 leading-7">
          {showMore
            ? news.description
            : news.description.substring(0, 150) + "..."}
        </p>

        <button
          onClick={() => setShowMore(!showMore)}
          className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          {showMore ? "Show Less" : "Read More"}
        </button>
      </div>
    </div>
  );
};

export default NewsCard;