import React from "react";

const StudentCard = ({ name, age, course, isPlaced }) => {
  return (
    <div>
      <h2>Task 1 - Primitive Props</h2>

      <p>Name : {name}</p>
      <p>Age : {age}</p>
      <p>Course : {course}</p>
      <p>Status : {isPlaced ? "Placed" : "Not Placed"}</p>
    </div>
  );
};

export default StudentCard;