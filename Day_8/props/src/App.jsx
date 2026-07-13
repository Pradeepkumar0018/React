import React from "react";
import StudentCard from "./components/StudentCard";
import EmployeeCard from "./components/EmployeeCard";
import StudentList from "./components/StudentList";

const App = () => {
  const employee = {
    name: "Rahul",
    email: "rahul@gmail.com",
    city: "Chennai",
    experience: 3,
  };

  const students = [
    {
      id: 1,
      name: "Sudhan",
      course: "React",
    },
    {
      id: 2,
      name: "Rahul",
      course: "MERN",
    },
    {
      id: 3,
      name: "Vijay",
      course: "Node",
    },
    {
      id: 4,
      name: "Kumar",
      course: "Java",
    },
    {
      id: 5,
      name: "Arun",
      course: "Python",
    },
  ];

  return (
    <>
      <StudentCard
        name="Sudhan"
        age={25}
        course="React"
        isPlaced={true}
      />

      <hr />

      <EmployeeCard employee={employee} />

      <hr />

      <StudentList students={students} />
    </>
  );
};

export default App;