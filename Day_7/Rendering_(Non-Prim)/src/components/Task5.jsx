const Task5 = () => {
  const email = undefined;

  return (
    <>
      <h2>Task 5 - Undefined Rendering</h2>
      <h3>{email ? email : "Email Not Available"}</h3>
    </>
  );
};

export default Task5;