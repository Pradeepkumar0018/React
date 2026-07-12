const Task8 = () => {
  const trainer = {
    name: "Pradeep",
    course: "React",
    experience: "2 Years",
  };

  return (
    <>
      <h2>Task 8 - Object Rendering</h2>

      <div>
        <h3>Name : {trainer.name}</h3>
        <h3>Course : {trainer.course}</h3>
        <h3>Experience : {trainer.experience}</h3>
      </div>
    </>
  );
};

export default Task8;