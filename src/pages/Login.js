import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  const handleLogin = () => {
    // Basic validation
    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    // Store login info (for later use)
    localStorage.setItem("user", JSON.stringify({ username, role }));

    // Redirect based on role
    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/user");
    }
  };

  return (
    <div className="page-container flex items-center justify-center" style={{
      background: "linear-gradient(135deg, var(--primary-color) 0%, var(--bg-dark) 100%)",
      minHeight: "100vh"
    }}>
      <div className="card" style={{
        maxWidth: "400px",
        width: "100%",
        margin: "var(--spacing-lg)"
      }}>
        <div className="card-header text-center">
          <h2 className="text-2xl font-bold text-primary" style={{ margin: 0 }}>
            🔐 Welcome to InternVault
          </h2>
          <p className="text-secondary" style={{ margin: "var(--spacing-sm) 0 0 0" }}>
            Sign in to access your dashboard
          </p>
        </div>

        <div className="card-content">
          <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
            <div className="form-group">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Select Role</label>
              <select
                className="form-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="user">👤 Student</option>
                <option value="admin">👨‍💼 Administrator</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
              🚀 Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;