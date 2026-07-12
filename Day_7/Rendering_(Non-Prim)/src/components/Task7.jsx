const Task7 = () => {
  const heroes = ["Vijay", "Ajith", "Suriya", "SK", "Dhanush"];

  return (
    <>
      <h2>Task 7 - Array Rendering</h2>

      {heroes.map((hero, index) => (
        <li key={index}>{hero}</li>
      ))}
    </>
  );
};

export default Task7;