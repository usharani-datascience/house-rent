import React from "react";

function Register() {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Register on RentEase</h1>
      <form style={{ display: "inline-block", textAlign: "left" }}>
        <div style={{ marginBottom: "10px" }}>
          <label>Name: </label>
          <input type="text" placeholder="Enter name" />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Email: </label>
          <input type="email" placeholder="Enter email" />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Password: </label>
          <input type="password" placeholder="Enter password" />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;