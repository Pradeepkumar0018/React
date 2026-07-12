const Task9 = () => {
  const students = [
    { id: 1, name: "Rahul", course: "React" },
    { id: 2, name: "Priya", course: "Java" },
    { id: 3, name: "Karthik", course: "Python" },
  ];

  return (
    <>
      <h2>Task 9 - Array of Objects</h2>

      {students.map((student) => (
        <div key={student.id}>
          <h3>{student.name}</h3>
          <p>{student.course}</p>
        </div>
      ))}
    </>
  );
};

export default Task9;