const NewsCard = ({ news }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-5">

      <img
        src={news.image}
        alt={news.title}
        className="w-full h-60 object-cover rounded-lg"
      />

      <h2 className="text-2xl font-bold mt-4">
        {news.title}
      </h2>

      <p className="text-gray-500 mt-2">
        {news.date}
      </p>

      <p className="mt-3 text-justify">
        {news.description}
      </p>
    </div>
  );
};

export default NewsCard;