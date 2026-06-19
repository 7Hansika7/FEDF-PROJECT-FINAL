import { useState, useEffect } from "react";

function StudentRegistration() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");

  const [student, setStudent] = useState({
    name: "",
    rollNo: "",
  });

  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  useEffect(() => {
    if (student.name !== "") {
      console.log("Student Registered");
    }
  }, [student]);

  const register = () => {
    setStudent({
      name,
      rollNo,
    });
  };

  return (
    <div>
      <h2>Student Registration System</h2>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />
      <input
        type="text"
        placeholder="Enter Roll Number"
        value={rollNo}
        onChange={(e) => setRollNo(e.target.value)}
      />
      <br /><br />
      <button onClick={register}>Register</button>
      <h3>Registered Student Details</h3>
      <p><b>Name:</b> {student.name}</p>
      <p><b>Roll No:</b> {student.rollNo}</p>
    </div>
  );
}
export default StudentRegistration;