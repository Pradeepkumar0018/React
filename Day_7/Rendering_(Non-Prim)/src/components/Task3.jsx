const Task3 = () => {
  const isLogin = true;

  return (
    <>
      <h2>Task 3 - Boolean Rendering</h2>
      <h3>{isLogin ? "Welcome User" : "Please Login"}</h3>
    </>
  );
};

export default Task3;