import { useState } from "react";

function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [rName, setRName] = useState("");
  const [rEmail, setREmail] = useState("");

  const register = () => {
    setRName(name);
    setREmail(email);
  };

  return (
    <div>
      <h2>Registration Form</h2>

      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={register}>Register</button>

      <hr />

      <h2>Registered Details</h2>

      <p><b>Name:</b> {rName}</p>
      <p><b>Email:</b> {rEmail}</p>
    </div>
  );
}

export default RegistrationForm;