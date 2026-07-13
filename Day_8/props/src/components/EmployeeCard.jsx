import React from "react";

const EmployeeCard = ({ employee }) => {
  return (
    <div>
      <h2>Task 2 - Object Props</h2>

      <p>Name : {employee.name}</p>
      <p>Email : {employee.email}</p>
      <p>City : {employee.city}</p>
      <p>Experience : {employee.experience} Years</p>
    </div>
  );
};

export default EmployeeCard;