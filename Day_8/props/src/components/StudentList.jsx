import React from "react";

const StudentList = ({ students }) => {
  return (
    <div>
      <h2>Task 3 - Array of Objects Props</h2>

      {students.map((student) => (
        <p key={student.id}>
          {student.id} - {student.name} - {student.course}
        </p>
      ))}
    </div>
  );
};

export default StudentList;