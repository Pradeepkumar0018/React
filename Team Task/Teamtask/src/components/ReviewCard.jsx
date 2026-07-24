
const ReviewCard = ({ review }) => {
  return (
    <div className="bg-yellow-100 p-5 rounded-lg shadow">

      <h2 className="text-xl font-bold mb-3">
        My Review
      </h2>

      <p>{review}</p>

    </div>
  );
};

export default ReviewCard;