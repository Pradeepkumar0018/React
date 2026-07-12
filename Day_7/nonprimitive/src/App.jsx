import React from "react";

const App = () => {
  const arr = [
    {
      name: "Pradeep",
      subject: "React",
      age: 21,
    },
    {
      name: "Rahul",
      subject: "JavaScript",
      age: 22,
    },
    {name:"Bala",
      subject:"HTML",
      age:23,
    },
  ];

  return (
    <>
      <div className="bg-red-600 flex p-10 justify-center gap-6 ">
        {arr.map((elem, i) => (
          <div
            key={i}
            className="w-72 bg-black text-white shadow-lg rounded-lg p-10 text-center border"
          >
            <h1 className="text-2xl font-bold text-blue-600">
              {elem.name}
            </h1>

            <p className="mt-3">
              <span className="font-semibold">Subject:</span> {elem.subject}
            </p>

            <p className="mt-2">
              <span className="font-semibold">Age:</span> {elem.age}
            </p>

            
          </div>
        ))}
      </div>
    </>
  );
};

export default App;