import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Vehicle Owner");

  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    if (role === "Company") {
      navigate("/company-dashboard");
    } else {
      navigate("/owner-dashboard");
    }
  }

  return (
    <div>
      <h1>DispatchPro</h1>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <label>Login As</label>
        <br />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option>Vehicle Owner</option>
          <option>Company</option>
        </select>

        <br /><br />

        <label>Email</label>
        <br />
        <input type="email" required placeholder="Enter your email" value={email} 
        onChange={(e) => setEmail(e.target.value)}/>

        <br /><br />

        <label>Password</label>
        <br />
        <input type="password" required placeholder="Enter your password" value={password} 
        onChange={(e) => setPassword(e.target.value)}/>

        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;