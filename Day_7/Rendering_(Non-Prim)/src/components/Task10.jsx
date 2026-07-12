const Task10 = () => {
  const companyName = "Infosys";
  const totalEmployees = 5000;
  const isHiring = true;

  const CEO = {
    name: "Nandan",
    age: 60,
  };

  const departments = ["HR", "Developer", "Testing"];

  const employees = [
    { id: 1, name: "Arun", role: "Frontend" },
    { id: 2, name: "Divya", role: "Backend" },
    { id: 3, name: "Kiran", role: "Tester" },
  ];

  const getLocation = () => "Chennai";

  return (
    <>
      <h2>Task 10 - Mixed Rendering</h2>

      <h3>{companyName}</h3>
      <p>Total Employees : {totalEmployees}</p>
      <p>{isHiring ? "Hiring" : "Not Hiring"}</p>

      <h3>CEO : {CEO.name}</h3>

      <h3>Departments</h3>
      {departments.map((dept, index) => (
        <li key={index}>{dept}</li>
      ))}

      <h3>Employees</h3>
      {employees.map((emp) => (
        <div key={emp.id}>
          <p>{emp.name}</p>
          <p>{emp.role}</p>
        </div>
      ))}

      <h3>Location : {getLocation()}</h3>
    </>
  );
};

export default Task10;