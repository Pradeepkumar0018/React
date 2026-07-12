const Task4 = () => {
  const profileImage = null;

  return (
    <>
      <h2>Task 4 - Null Rendering</h2>
      <h3>{profileImage ? "Image Found" : "No Image Found"}</h3>
    </>
  );
};

export default Task4;