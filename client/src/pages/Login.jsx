import React from "react";

function Login() {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Login to RentEase</h1>
      <form style={{ display: "inline-block", textAlign: "left" }}>
        <div style={{ marginBottom: "10px" }}>
          <label>Email: </label>
          <input type="email" placeholder="Enter email" />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Password: </label>
          <input type="password" placeholder="Enter password" />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;